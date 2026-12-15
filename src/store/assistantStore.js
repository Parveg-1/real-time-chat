import { create } from "zustand";
import { persist } from "zustand/middleware";

import { WELCOME_MESSAGE } from "../data/assistant.js";
import {
  getAssistantReply,
  makeConversationTitle,
} from "../utils/assistantUtils.js";

// Counters keep ids unique even when several messages are created quickly.
let conversationCounter = 0;
let messageCounter = 0;

// Pending reply timers are keyed by conversation id so a new message can
// restart the simulated reply cleanly.
const replyTimers = new Map();

function createId(prefix) {
  if (prefix === "assistant-chat") conversationCounter += 1;
  else messageCounter += 1;

  return `${prefix}-${Date.now()}-${
    prefix === "assistant-chat" ? conversationCounter : messageCounter
  }`;
}

// Build one message. The assistant always answers with plain text.
function createMessage(role, text, kind = "text") {
  return {
    id: createId("assistant-msg"),
    role,
    kind,
    text,
    createdAt: new Date().toISOString(),
  };
}

// Every new chat begins with the same welcome message, which is saved with
// the conversation so the greeting is still there after a refresh.
function createConversation() {
  const welcomeMessage = createMessage(
    "assistant",
    WELCOME_MESSAGE,
    "welcome"
  );

  return {
    id: createId("assistant-chat"),
    title: "New chat",
    messages: [welcomeMessage],
    createdAt: welcomeMessage.createdAt,
    updatedAt: welcomeMessage.createdAt,
  };
}

function hasUserMessage(conversation) {
  return conversation.messages.some((message) => message.role === "user");
}

function withoutTyping(typingByConversationId, conversationId) {
  const next = { ...typingByConversationId };
  delete next[conversationId];
  return next;
}

function clearPendingReply(conversationId, get) {
  const timers = replyTimers.get(conversationId);

  if (timers) {
    clearTimeout(timers.typingTimer);
    clearTimeout(timers.replyTimer);
    replyTimers.delete(conversationId);
  }

  get().clearTyping(conversationId);
}

// Show a typing indicator first, then add the mock assistant reply.
function scheduleMockReply(conversationId, userText, messageCount, get) {
  clearPendingReply(conversationId, get);

  const replyText = getAssistantReply(userText, messageCount);

  const typingTimer = setTimeout(() => {
    get().setTyping(conversationId);
  }, 450);

  // Longer answers feel like they take a little more time to compose.
  const replyDelay = Math.min(2800, 1100 + replyText.length * 10);

  const replyTimer = setTimeout(() => {
    replyTimers.delete(conversationId);
    get().receiveAssistantMessage(conversationId, replyText);
  }, replyDelay);

  replyTimers.set(conversationId, { typingTimer, replyTimer });
}

// The signed-in user's first conversation is ready as soon as the store loads.
const firstConversation = createConversation();

// The assistant store keeps conversations and the mock replies.
// persist() saves the history in localStorage under "pulsechat-assistant".
export const useAssistantStore = create(
  persist(
    (set, get) => ({
      // State
      conversations: [firstConversation],
      activeConversationId: firstConversation.id,

      // conversationId -> true while the assistant is "typing".
      // Temporary UI state is deliberately not persisted.
      typingByConversationId: {},

      // Action: open a conversation from the history list.
      selectConversation: (conversationId) => {
        const exists = get().conversations.some(
          (conversation) => conversation.id === conversationId
        );

        if (exists) set({ activeConversationId: conversationId });
      },

      // Action: start a new chat. An existing empty chat is reused instead
      // of creating several identical "New chat" entries.
      startNewChat: () => {
        const state = get();
        const emptyConversation = state.conversations.find(
          (conversation) => !hasUserMessage(conversation)
        );

        if (emptyConversation) {
          set({ activeConversationId: emptyConversation.id });
          return emptyConversation;
        }

        const conversation = createConversation();

        set((current) => ({
          conversations: [conversation, ...current.conversations],
          activeConversationId: conversation.id,
        }));

        return conversation;
      },

      // Action: send a message and schedule a simulated reply.
      sendMessage: (text, conversationId = get().activeConversationId) => {
        const trimmed = String(text ?? "").trim();

        if (!trimmed) return null;

        let conversation = get().conversations.find(
          (item) => item.id === conversationId
        );

        // If the conversation disappeared, start a fresh one.
        if (!conversation) {
          conversation = get().startNewChat();
          conversationId = conversation.id;
        }

        const userMessage = createMessage("user", trimmed);
        const isFirstUserMessage = !hasUserMessage(conversation);

        set((state) => ({
          conversations: state.conversations.map((item) =>
            item.id === conversationId
              ? {
                  ...item,
                  title: isFirstUserMessage
                    ? makeConversationTitle(trimmed)
                    : item.title,
                  messages: [...item.messages, userMessage],
                  updatedAt: userMessage.createdAt,
                }
              : item
          ),
        }));

        scheduleMockReply(
          conversationId,
          trimmed,
          conversation.messages.length,
          get
        );

        return userMessage;
      },

      // Action: mark a conversation as "typing".
      setTyping: (conversationId) => {
        set((state) => ({
          typingByConversationId: {
            ...state.typingByConversationId,
            [conversationId]: true,
          },
        }));
      },

      // Action: remove the typing indicator.
      clearTyping: (conversationId) => {
        set((state) => ({
          typingByConversationId: withoutTyping(
            state.typingByConversationId,
            conversationId
          ),
        }));
      },

      // Action: add the mock assistant reply to a conversation.
      receiveAssistantMessage: (conversationId, text) => {
        const exists = get().conversations.some(
          (conversation) => conversation.id === conversationId
        );

        if (!exists) {
          get().clearTyping(conversationId);
          return;
        }

        const reply = createMessage("assistant", text);

        set((state) => ({
          conversations: state.conversations.map((conversation) =>
            conversation.id === conversationId
              ? {
                  ...conversation,
                  messages: [...conversation.messages, reply],
                  updatedAt: reply.createdAt,
                }
              : conversation
          ),
          typingByConversationId: withoutTyping(
            state.typingByConversationId,
            conversationId
          ),
        }));
      },

      // Action: remove a conversation from the history.
      deleteConversation: (conversationId) => {
        clearPendingReply(conversationId, get);

        const remaining = get().conversations.filter(
          (conversation) => conversation.id !== conversationId
        );

        // Never leave the page without an active conversation.
        if (remaining.length === 0) {
          const conversation = createConversation();

          set({
            conversations: [conversation],
            activeConversationId: conversation.id,
            typingByConversationId: withoutTyping(
              get().typingByConversationId,
              conversationId
            ),
          });

          return;
        }

        set((state) => {
          // When the open chat is deleted, open the most recently used one.
          const nextActive = remaining.reduce(
            (latest, conversation) =>
              new Date(conversation.updatedAt) > new Date(latest.updatedAt)
                ? conversation
                : latest,
            remaining[0]
          );

          return {
            conversations: remaining,
            activeConversationId:
              state.activeConversationId === conversationId
                ? nextActive.id
                : state.activeConversationId,
            typingByConversationId: withoutTyping(
              state.typingByConversationId,
              conversationId
            ),
          };
        });
      },
    }),
    {
      // The key used inside localStorage.
      name: "pulsechat-assistant",

      // Only save the conversations and which one is open.
      partialize: (state) => ({
        conversations: state.conversations,
        activeConversationId: state.activeConversationId,
      }),
    }
  )
);
