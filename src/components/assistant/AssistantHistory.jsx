import { useMemo } from "react";
import { History, Plus, Trash2, X } from "lucide-react";

import AssistantAvatar from "./AssistantAvatar";
import { useAssistantStore } from "../../store/assistantStore";
import { formatChatTime } from "../../utils/chatUtils";
import { getConversationPreview } from "../../utils/assistantUtils";

// The history panel lists every saved assistant conversation.
// It is a permanent column on desktop and a drawer on smaller screens.
function AssistantHistory({ onNewChat, onSelect, onClose }) {
  const conversations = useAssistantStore((state) => state.conversations);
  const activeConversationId = useAssistantStore(
    (state) => state.activeConversationId
  );
  const deleteConversation = useAssistantStore(
    (state) => state.deleteConversation
  );

  // Newest conversations appear first.
  const sortedConversations = useMemo(
    () =>
      [...conversations].sort(
        (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
      ),
    [conversations]
  );

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-white dark:bg-slate-900">
      {/* Panel header */}
      <div className="flex h-16 shrink-0 items-center gap-2 border-b border-slate-200 px-4 dark:border-slate-800">
        <History size={18} className="shrink-0 text-indigo-600 dark:text-indigo-400" />

        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            Chat history
          </h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {conversations.length}{" "}
            {conversations.length === 1 ? "conversation" : "conversations"}
          </p>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat history"
            title="Close chat history"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* New chat action */}
      <div className="shrink-0 border-b border-slate-200 p-3 dark:border-slate-800">
        <button
          type="button"
          onClick={onNewChat}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
        >
          <Plus size={17} />
          New chat
        </button>
      </div>

      {/* Saved conversations */}
      <div className="min-h-0 flex-1 overflow-y-auto p-2">
        {sortedConversations.length === 0 ? (
          <div className="px-3 py-8 text-center">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              No conversations yet
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Start a new chat with Pulse AI.
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            {sortedConversations.map((conversation) => {
              const isActive = conversation.id === activeConversationId;

              return (
                <div
                  key={conversation.id}
                  className={`group flex items-stretch rounded-xl transition ${
                    isActive
                      ? "bg-indigo-50 dark:bg-indigo-500/10"
                      : "hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelect?.(conversation.id)}
                    aria-current={isActive ? "true" : undefined}
                    className="flex min-w-0 flex-1 items-start gap-2.5 rounded-xl px-2.5 py-2.5 text-left"
                  >
                    <AssistantAvatar size="sm" />

                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span
                          className={`min-w-0 flex-1 truncate text-sm font-semibold ${
                            isActive
                              ? "text-indigo-700 dark:text-indigo-200"
                              : "text-slate-800 dark:text-slate-100"
                          }`}
                        >
                          {conversation.title}
                        </span>

                        <span className="shrink-0 text-[10px] text-slate-400 dark:text-slate-500">
                          {formatChatTime(conversation.updatedAt)}
                        </span>
                      </span>

                      <span className="mt-0.5 block truncate text-xs text-slate-500 dark:text-slate-400">
                        {getConversationPreview(conversation)}
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteConversation(conversation.id)}
                    aria-label={`Delete ${conversation.title}`}
                    title="Delete conversation"
                    className="my-2 mr-1 self-center rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-400 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <p className="shrink-0 border-t border-slate-200 px-4 py-3 text-[10px] leading-relaxed text-slate-400 dark:border-slate-800 dark:text-slate-500">
        Conversations are saved in this browser. Clearing site data removes
        them.
      </p>
    </div>
  );
}

export default AssistantHistory;
