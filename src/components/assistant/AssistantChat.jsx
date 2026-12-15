import { useEffect, useRef } from "react";
import { PanelLeftOpen, SquarePen } from "lucide-react";

import AssistantAvatar from "./AssistantAvatar";
import AssistantComposer from "./AssistantComposer";
import AssistantMessage from "./AssistantMessage";
import AssistantTypingIndicator from "./AssistantTypingIndicator";
import AssistantWelcome from "./AssistantWelcome";
import { ASSISTANT } from "../../data/assistant.js";
import { useAssistantStore } from "../../store/assistantStore";

// The active assistant conversation: header, messages, suggestions, and input.
function AssistantChat({ conversation, onNewChat, onOpenHistory }) {
  const isTyping = useAssistantStore((state) =>
    Boolean(state.typingByConversationId[conversation.id])
  );
  const sendMessage = useAssistantStore((state) => state.sendMessage);

  const scrollRef = useRef(null);
  const previousConversationId = useRef(conversation.id);

  const hasUserMessage = conversation.messages.some(
    (message) => message.role === "user"
  );

  // Keep the newest message in view. Switching conversations jumps to the
  // bottom, while new messages scroll smoothly.
  useEffect(() => {
    const container = scrollRef.current;

    if (!container) return;

    const behavior =
      previousConversationId.current === conversation.id ? "smooth" : "auto";

    container.scrollTo({ top: container.scrollHeight, behavior });
    previousConversationId.current = conversation.id;
  }, [conversation.id, conversation.messages.length, isTyping]);

  function handleSend(text) {
    sendMessage(text, conversation.id);
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* Chat header */}
      <header className="flex h-16 shrink-0 items-center gap-2 border-b border-slate-200 bg-white px-3 dark:border-slate-800 dark:bg-slate-900 sm:gap-3 sm:px-4">
        <button
          type="button"
          onClick={onOpenHistory}
          aria-label="Open chat history"
          title="Open chat history"
          className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
        >
          <PanelLeftOpen size={20} />
        </button>

        <AssistantAvatar size="md" />

        <div className="min-w-0 flex-1">
          <h1 className="truncate font-semibold text-slate-900 dark:text-white">
            {ASSISTANT.name}
          </h1>

          <p
            className={`flex items-center gap-1.5 truncate text-xs ${
              isTyping
                ? "font-medium text-indigo-600 dark:text-indigo-400"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {!isTyping && (
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-green-500" />
            )}
            {isTyping
              ? `${ASSISTANT.name} is typing…`
              : "AI assistant · Always available"}
          </p>
        </div>

        <button
          type="button"
          onClick={onNewChat}
          title="Start a new chat"
          aria-label="Start a new chat"
          className="flex shrink-0 items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
        >
          <SquarePen size={18} />
          <span className="hidden sm:inline">New chat</span>
        </button>
      </header>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950"
      >
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-4 sm:p-6">
          {conversation.messages.map((message) =>
            message.kind === "welcome" ? (
              <AssistantWelcome
                key={message.id}
                message={message}
                showSuggestions={!hasUserMessage}
                onSelectSuggestion={handleSend}
              />
            ) : (
              <AssistantMessage key={message.id} message={message} />
            )
          )}

          {isTyping && <AssistantTypingIndicator />}
        </div>
      </div>

      {/* key resets the draft when the user switches conversations. */}
      <AssistantComposer
        key={conversation.id}
        onSend={handleSend}
      />
    </div>
  );
}

export default AssistantChat;
