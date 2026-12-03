import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";

import { useAuthStore } from "../../store/authStore";
import { useChatStore } from "../../store/chatStore";
import {
  formatMessageTime,
  getMessagePreviewText,
  getUserById,
} from "../../utils/chatUtils";

// MessageSearchBar filters the messages in the open conversation.
// Selecting a result highlights and scrolls to that message.
function MessageSearchBar({ chat, onClose }) {
  const [query, setQuery] = useState("");

  const messages = useChatStore((state) => state.messages);
  const highlightMessage = useChatStore((state) => state.highlightMessage);
  const currentUserId = useAuthStore((state) => state.user?.id);

  const results = useMemo(() => {
    const search = query.trim().toLowerCase();

    if (!search) return [];

    return messages
      .filter((message) => message.chatId === chat.id)
      .filter(
        (message) =>
          (message.text ?? "").toLowerCase().includes(search) ||
          (message.attachment?.name ?? "").toLowerCase().includes(search)
      )
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [chat.id, messages, query]);

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      onClose();
      return;
    }

    // Enter jumps to the newest matching message.
    if (event.key === "Enter" && results.length > 0) {
      event.preventDefault();
      highlightMessage(results[0].id);
    }
  }

  return (
    <div className="shrink-0 border-b border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
      <div className="relative">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search this conversation"
          aria-label="Search messages in this conversation"
          autoFocus
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close message search"
          title="Close message search"
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-200"
        >
          <X size={14} />
        </button>
      </div>

      {/* Results only appear after the user types. */}
      {query.trim() && (
        <div className="mt-2 max-h-56 overflow-y-auto">
          <p className="px-1 pb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {results.length} {results.length === 1 ? "message" : "messages"}
          </p>

          {results.length > 0 ? (
            results.map((message) => {
              const sender = getUserById(message.senderId);

              return (
                <button
                  key={message.id}
                  type="button"
                  onClick={() => highlightMessage(message.id)}
                  className="flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left transition hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      {message.senderId === currentUserId
                        ? "You"
                        : (sender?.name ?? "Unknown user")}
                    </span>
                    <span className="block truncate text-xs text-slate-600 dark:text-slate-300">
                      {getMessagePreviewText(message)}
                    </span>
                  </span>

                  <span className="shrink-0 text-[10px] text-slate-400 dark:text-slate-500">
                    {formatMessageTime(message.createdAt)}
                  </span>
                </button>
              );
            })
          ) : (
            <p className="px-2 py-3 text-center text-xs text-slate-500 dark:text-slate-400">
              No messages match "{query.trim()}".
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default MessageSearchBar;
