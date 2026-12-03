import { create } from "zustand";

import { chats as initialChats } from "../data/chats.js";
import { messages as initialMessages } from "../data/messages.js";
import { users } from "../data/users.js";
import { useNotificationStore } from "./notificationStore.js";
import { useSettingsStore } from "./settingsStore.js";

// A few short answers used by the simulated real-time reply.
// A real backend would send these events through Socket.IO.
const MOCK_REPLIES = [
  "Got it, thanks for the update!",
  "Sounds good to me.",
  "Nice, let me take a look.",
  "That works. I will get back to you shortly.",
  "Great point — I was thinking the same thing.",
];

// Track pending reply timers so a new message restarts the demo cleanly.
const replyTimers = new Map();

let messageCounter = 0;
let chatCounter = 0;

// Pick the message type from the attached file.
function getMessageType(attachment) {
  if (!attachment) return "text";
  if (attachment.mimeType?.startsWith("image/")) return "image";
  if (attachment.mimeType?.startsWith("video/")) return "video";
  return "file";
}

// Build a message with the same shape as the messages in src/data/messages.js.
function createMessage({
  chatId,
  senderId,
  text,
  status = "sent",
  replyToId = null,
  attachment = null,
}) {
  messageCounter += 1;

  return {
    id: `msg-local-${Date.now()}-${messageCounter}`,
    chatId,
    senderId,
    text,
    type: getMessageType(attachment),
    createdAt: new Date().toISOString(),
    status,
    reactions: [],
    replyToId,
    pinned: false,
    starred: false,
    edited: false,
    forwarded: false,
    attachment,
  };
}

// Build a new private conversation for a contact who has no chat yet.
function createPrivateChat(user, currentUserId) {
  chatCounter += 1;

  return {
    id: `chat-local-${Date.now()}-${chatCounter}`,
    type: "private",
    participantIds: [currentUserId, user.id],
    name: user.name,
    avatar: user.avatar,
    about: user.about,
    lastMessage: "",
    lastMessageSenderId: null,
    lastMessageTime: null,
    lastMessageType: "text",
    unreadCount: 0,
    muted: false,
    pinned: false,
    createdAt: new Date().toISOString(),
  };
}

// A few colors used when a new group needs an avatar.
const GROUP_COLORS = [
  "4f46e5",
  "0ea5e9",
  "10b981",
  "f59e0b",
  "ec4899",
  "8b5cf6",
];

// Build a simple avatar URL for a new group name.
function createGroupAvatar(name) {
  const colorIndex =
    [...name].reduce((total, character) => total + character.charCodeAt(0), 0) %
    GROUP_COLORS.length;

  return `https://ui-avatars.com/api/?name=${encodeURIComponent(
    name
  )}&background=${GROUP_COLORS[colorIndex]}&color=ffffff&size=150&bold=true`;
}

// Build a new group conversation. The signed-in user becomes its first admin.
function createGroupChat({ name, about, participantIds, currentUserId }) {
  chatCounter += 1;

  return {
    id: `group-local-${Date.now()}-${chatCounter}`,
    type: "group",
    participantIds,
    adminIds: [currentUserId],
    name,
    avatar: createGroupAvatar(name),
    about: about || "A new group conversation.",
    lastMessage: "",
    lastMessageSenderId: null,
    lastMessageTime: null,
    lastMessageType: "text",
    unreadCount: 0,
    muted: false,
    pinned: false,
    createdAt: new Date().toISOString(),
  };
}

// Short text used in the conversation list when a message has no caption.
function getPreviewText(message) {
  if (message.text) return message.text;
  if (message.type === "image") return "Photo";
  if (message.type === "video") return "Video";
  if (message.attachment?.name) return message.attachment.name;

  return "Attachment";
}

// Copy a chat with its preview fields updated to match the newest message.
function withUpdatedPreview(chat, message, unreadChange = 0) {
  return {
    ...chat,
    lastMessage: getPreviewText(message),
    lastMessageSenderId: message.senderId,
    lastMessageTime: message.createdAt,
    lastMessageType: message.type,
    unreadCount: Math.max(0, chat.unreadCount + unreadChange),
  };
}

// Find the newest message in one conversation.
function getLatestMessage(messages, chatId) {
  return (
    messages
      .filter((message) => message.chatId === chatId)
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
      .at(-1) ?? null
  );
}

// Rebuild a chat preview after an edit or delete.
function refreshChatPreview(chat, messages) {
  const latest = getLatestMessage(messages, chat.id);

  if (!latest) {
    return {
      ...chat,
      lastMessage: "",
      lastMessageSenderId: null,
      lastMessageTime: null,
      lastMessageType: "text",
      unreadCount: 0,
    };
  }

  return withUpdatedPreview(chat, latest);
}

// Pick someone other than the signed-in user to send the mock reply.
function chooseReplyUser(chat, senderId) {
  const candidates = chat.participantIds.filter(
    (id) => id !== senderId && users.some((user) => user.id === id)
  );

  return candidates[Math.floor(Math.random() * candidates.length)] ?? null;
}

// A slightly more helpful reply when the user asked a question.
function makeReplyText(userText) {
  if (userText.trim().endsWith("?")) {
    return "Good question — let me check and get back to you.";
  }

  return MOCK_REPLIES[Math.floor(Math.random() * MOCK_REPLIES.length)];
}

// Remove a typing entry without keeping an empty value in the object.
function withoutTyping(typingByChatId, chatId) {
  const next = { ...typingByChatId };
  delete next[chatId];
  return next;
}

// Cancel a previous simulated reply for the same chat.
function clearPendingReply(chatId, get) {
  const timers = replyTimers.get(chatId);

  if (timers) {
    clearTimeout(timers.typingTimer);
    clearTimeout(timers.replyTimer);
    replyTimers.delete(chatId);
  }

  get().clearTyping(chatId);
}

// Show a typing state first, then deliver a short mock reply.
function scheduleMockReply(chat, senderId, userText, get) {
  const replyUserId = chooseReplyUser(chat, senderId);

  if (!replyUserId) return;

  clearPendingReply(chat.id, get);

  const typingTimer = setTimeout(() => {
    get().setTyping(chat.id, replyUserId);
  }, 700);

  const replyTimer = setTimeout(() => {
    replyTimers.delete(chat.id);
    get().receiveMessage(chat.id, replyUserId, makeReplyText(userText));
  }, 2600);

  replyTimers.set(chat.id, { typingTimer, replyTimer });
}

// The chat store holds conversations, messages, and the open conversation.
// Components read from this store instead of importing mock data directly.
export const useChatStore = create((set, get) => ({
  // State
  // The starting values come from the mock data files.
  chats: initialChats,
  messages: initialMessages,

  // null means no conversation is open yet.
  activeChatId: null,

  // The message briefly highlighted after a message search result is clicked.
  highlightedMessageId: null,

  // chatId -> userId. Used for the simulated "typing…" status.
  typingByChatId: {},

  // The message being quoted or edited in the composer.
  replyingToMessageId: null,
  editingMessageId: null,

  // Action: open a conversation by its id.
  // Opening a conversation also clears its unread badges.
  selectChat: (chatId) => {
    set({
      activeChatId: chatId,
      highlightedMessageId: null,
      replyingToMessageId: null,
      editingMessageId: null,
    });
    get().markChatAsRead(chatId);
    useNotificationStore.getState().markChatNotificationsAsRead(chatId);
  },

  // Action: open an existing private chat for this person, or create one.
  startChatWithUser: (userId, currentUserId) => {
    if (!userId || !currentUserId || userId === currentUserId) return null;

    const existingChat = get().chats.find(
      (chat) =>
        chat.type === "private" &&
        chat.participantIds.includes(userId) &&
        chat.participantIds.includes(currentUserId)
    );

    if (existingChat) {
      get().selectChat(existingChat.id);
      return existingChat;
    }

    const user = users.find((item) => item.id === userId);

    if (!user) return null;

    const newChat = createPrivateChat(user, currentUserId);

    set((state) => ({
      chats: [newChat, ...state.chats],
    }));

    get().selectChat(newChat.id);
    return newChat;
  },

  // Action: create a group and select it.
  // The current user is added automatically and becomes the first admin.
  createGroup: ({ name, about = "", participantIds = [], currentUserId }) => {
    const trimmedName = name?.trim();

    if (!trimmedName || !currentUserId) return null;

    // Keep only real users, remove duplicates, and never add the current
    // user twice. A group needs at least one other member.
    const uniqueMemberIds = [
      ...new Set(participantIds),
    ].filter(
      (id) => id !== currentUserId && users.some((user) => user.id === id)
    );

    if (uniqueMemberIds.length === 0) return null;

    const newGroup = createGroupChat({
      name: trimmedName,
      about: about.trim(),
      participantIds: [currentUserId, ...uniqueMemberIds],
      currentUserId,
    });

    set((state) => ({
      chats: [newGroup, ...state.chats],
    }));

    get().selectChat(newGroup.id);
    return newGroup;
  },

  // Action: add one person to a group. Only a group admin can do this.
  addGroupMember: (chatId, userId, currentUserId) => {
    const chat = get().chats.find((item) => item.id === chatId);

    if (
      !chat ||
      chat.type !== "group" ||
      !chat.adminIds.includes(currentUserId) ||
      chat.participantIds.includes(userId) ||
      !users.some((user) => user.id === userId)
    ) {
      return false;
    }

    set((state) => ({
      chats: state.chats.map((item) =>
        item.id === chatId
          ? {
              ...item,
              participantIds: [...item.participantIds, userId],
            }
          : item
      ),
    }));

    return true;
  },

  // Action: remove someone else from a group. Only an admin can do this.
  removeGroupMember: (chatId, userId, currentUserId) => {
    const chat = get().chats.find((item) => item.id === chatId);

    if (
      !chat ||
      chat.type !== "group" ||
      !chat.adminIds.includes(currentUserId) ||
      userId === currentUserId ||
      !chat.participantIds.includes(userId)
    ) {
      return false;
    }

    set((state) => ({
      chats: state.chats.map((item) =>
        item.id === chatId
          ? {
              ...item,
              participantIds: item.participantIds.filter(
                (id) => id !== userId
              ),
              adminIds: item.adminIds.filter((id) => id !== userId),
            }
          : item
      ),
    }));

    return true;
  },

  // Action: leave a group. In this frontend demo the conversation and its
  // messages are removed from the signed-in user's list.
  leaveGroup: (chatId, currentUserId) => {
    const chat = get().chats.find((item) => item.id === chatId);

    if (
      !chat ||
      chat.type !== "group" ||
      !chat.participantIds.includes(currentUserId)
    ) {
      return false;
    }

    clearPendingReply(chatId, get);

    set((state) => {
      const leavingActiveChat = state.activeChatId === chatId;

      return {
        chats: state.chats.filter((item) => item.id !== chatId),
        messages: state.messages.filter(
          (message) => message.chatId !== chatId
        ),
        typingByChatId: withoutTyping(state.typingByChatId, chatId),
        activeChatId: leavingActiveChat ? null : state.activeChatId,
        highlightedMessageId: leavingActiveChat
          ? null
          : state.highlightedMessageId,
        replyingToMessageId: leavingActiveChat
          ? null
          : state.replyingToMessageId,
        editingMessageId: leavingActiveChat ? null : state.editingMessageId,
      };
    });

    // Notifications about a group should disappear with the group.
    useNotificationStore.getState().removeChatNotifications(chatId);

    return true;
  },

  // Action: close the open conversation.
  // The mobile layout will use this when the user goes back to the chat list.
  closeChat: () =>
    set({
      activeChatId: null,
      highlightedMessageId: null,
      replyingToMessageId: null,
      editingMessageId: null,
    }),

  // Action: highlight a message found with the message search.
  highlightMessage: (messageId) => set({ highlightedMessageId: messageId }),

  // Action: remove the search highlight.
  clearHighlight: () => set({ highlightedMessageId: null }),

  // Action: clear the unread count for one conversation.
  markChatAsRead: (chatId) =>
    set((state) => ({
      chats: state.chats.map((chat) =>
        chat.id === chatId ? { ...chat, unreadCount: 0 } : chat
      ),
    })),

  // Action: quote a message in the composer.
  startReply: (messageId) =>
    set({ replyingToMessageId: messageId, editingMessageId: null }),

  // Action: load one of the user's messages into the composer.
  startEdit: (messageId) =>
    set({ editingMessageId: messageId, replyingToMessageId: null }),

  // Action: close the reply or edit bar above the composer.
  cancelComposerAction: () =>
    set({ replyingToMessageId: null, editingMessageId: null }),

  // Action: send a text message with an optional attachment and update the
  // conversation preview. It also starts a short simulated reply so the demo
  // feels live. A message can be empty when it has an attachment.
  sendMessage: (chatId, text, senderId, replyToId = null, attachment = null) => {
    const trimmedText = text.trim();

    if ((!trimmedText && !attachment) || !senderId) return null;

    const chat = get().chats.find((item) => item.id === chatId);

    if (!chat) return null;

    // Ignore a reply target that no longer exists.
    const validReplyId =
      replyToId && get().messages.some((message) => message.id === replyToId)
        ? replyToId
        : null;

    const newMessage = createMessage({
      chatId,
      senderId,
      text: trimmedText,
      status: "sent",
      replyToId: validReplyId,
      attachment,
    });

    set((state) => ({
      messages: [...state.messages, newMessage],
      chats: state.chats.map((item) =>
        item.id === chatId ? withUpdatedPreview(item, newMessage) : item
      ),
      replyingToMessageId: null,
    }));

    scheduleMockReply(chat, senderId, trimmedText, get);
    return newMessage;
  },

  // Action: add an incoming message. This is used by the mock reply timer.
  // It marks the user's earlier messages in this chat as read.
  receiveMessage: (chatId, senderId, text) => {
    const trimmedText = text.trim();

    if (!trimmedText || !senderId) return null;

    const chat = get().chats.find((item) => item.id === chatId);

    if (!chat) return null;

    const newMessage = createMessage({
      chatId,
      senderId,
      text: trimmedText,
      status: get().activeChatId === chatId ? "read" : "delivered",
    });

    const unreadChange = get().activeChatId === chatId ? 0 : 1;

    set((state) => ({
      messages: [
        ...state.messages.map((message) =>
          message.chatId === chatId &&
          message.senderId !== senderId &&
          message.status !== "read"
            ? { ...message, status: "read" }
            : message
        ),
        newMessage,
      ],
      chats: state.chats.map((item) =>
        item.id === chatId
          ? withUpdatedPreview(item, newMessage, unreadChange)
          : item
      ),
      typingByChatId: withoutTyping(state.typingByChatId, chatId),
    }));

    // A reply in another conversation also creates a notification.
    // Muted chats still get an unread count, but no bell notification.
    // The two switches on the settings page can also suppress alerts.
    const settings = useSettingsStore.getState();
    const isGroup = chat.type === "group";
    const notificationsEnabled =
      settings.messageNotifications &&
      (!isGroup || settings.groupNotifications);

    if (
      get().activeChatId !== chatId &&
      !chat.muted &&
      notificationsEnabled
    ) {
      const sender = users.find((user) => user.id === senderId);

      useNotificationStore.getState().addNotification({
        type: isGroup ? "group" : "message",
        title: isGroup ? chat.name : sender?.name ?? chat.name,
        body: isGroup
          ? `${sender?.name ?? "Someone"}: ${trimmedText}`
          : trimmedText,
        actorId: senderId,
        chatId,
        messageId: newMessage.id,
      });
    }

    return newMessage;
  },

  // Action: save changes to one of the user's text messages.
  editMessage: (messageId, text, senderId) => {
    const trimmedText = text.trim();
    const existing = get().messages.find((message) => message.id === messageId);

    if (!trimmedText || !existing || existing.senderId !== senderId) return null;

    let updatedMessage = null;

    set((state) => {
      const nextMessages = state.messages.map((message) => {
        if (message.id !== messageId) return message;

        updatedMessage = {
          ...message,
          text: trimmedText,
          edited: true,
        };

        return updatedMessage;
      });

      return {
        messages: nextMessages,
        chats: state.chats.map((chat) =>
          chat.id === existing.chatId
            ? refreshChatPreview(chat, nextMessages)
            : chat
        ),
        editingMessageId: null,
      };
    });

    return updatedMessage;
  },

  // Action: remove one of the user's messages.
  deleteMessage: (messageId, senderId) => {
    const existing = get().messages.find((message) => message.id === messageId);

    if (!existing || existing.senderId !== senderId) return false;

    set((state) => {
      const nextMessages = state.messages.filter(
        (message) => message.id !== messageId
      );

      return {
        messages: nextMessages,
        chats: state.chats.map((chat) =>
          chat.id === existing.chatId
            ? refreshChatPreview(chat, nextMessages)
            : chat
        ),
        editingMessageId:
          state.editingMessageId === messageId
            ? null
            : state.editingMessageId,
        replyingToMessageId:
          state.replyingToMessageId === messageId
            ? null
            : state.replyingToMessageId,
      };
    });

    return true;
  },

  // Action: copy a message into another conversation.
  forwardMessage: (messageId, targetChatId, senderId) => {
    const source = get().messages.find((message) => message.id === messageId);
    const targetChat = get().chats.find((chat) => chat.id === targetChatId);

    if (!source || !targetChat || !senderId) return null;

    const forwardedMessage = {
      ...createMessage({
        chatId: targetChatId,
        senderId,
        text: source.text,
      }),
      type: source.type,
      attachment: source.attachment,
      forwarded: true,
    };

    set((state) => ({
      messages: [...state.messages, forwardedMessage],
      chats: state.chats.map((chat) =>
        chat.id === targetChatId
          ? withUpdatedPreview(chat, forwardedMessage)
          : chat
      ),
    }));

    return forwardedMessage;
  },

  // Action: add or remove the user's reaction to a message.
  // A user has one reaction per message, so choosing a new emoji
  // removes the previous one.
  toggleReaction: (messageId, emoji, userId) => {
    if (!messageId || !emoji || !userId) return;

    set((state) => ({
      messages: state.messages.map((message) => {
        if (message.id !== messageId) return message;

        const alreadyReacted = message.reactions.some(
          (reaction) =>
            reaction.emoji === emoji && reaction.userIds.includes(userId)
        );

        let reactions;

        if (alreadyReacted) {
          // Remove the user, then drop the emoji if nobody is left.
          reactions = message.reactions
            .map((reaction) =>
              reaction.emoji === emoji
                ? {
                    ...reaction,
                    userIds: reaction.userIds.filter((id) => id !== userId),
                  }
                : reaction
            )
            .filter((reaction) => reaction.userIds.length > 0);
        } else {
          // Remove the user from any other reaction first.
          const withoutUser = message.reactions
            .map((reaction) => ({
              ...reaction,
              userIds: reaction.userIds.filter((id) => id !== userId),
            }))
            .filter((reaction) => reaction.userIds.length > 0);

          const existingReaction = withoutUser.find(
            (reaction) => reaction.emoji === emoji
          );

          reactions = existingReaction
            ? withoutUser.map((reaction) =>
                reaction.emoji === emoji
                  ? {
                      ...reaction,
                      userIds: [...reaction.userIds, userId],
                    }
                  : reaction
              )
            : [...withoutUser, { emoji, userIds: [userId] }];
        }

        return { ...message, reactions };
      }),
    }));
  },

  // Action: show that someone is typing in a conversation.
  setTyping: (chatId, userId) =>
    set((state) => ({
      typingByChatId: { ...state.typingByChatId, [chatId]: userId },
    })),

  // Action: hide the typing state for a conversation.
  clearTyping: (chatId) =>
    set((state) => ({
      typingByChatId: withoutTyping(state.typingByChatId, chatId),
    })),
}));
