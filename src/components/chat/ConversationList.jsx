import { useMemo, useState } from "react";
import { MessageSquarePlus, Search, UsersRound, X } from "lucide-react";

import ConversationItem from "./ConversationItem";
import { useAuthStore } from "../../store/authStore";
import { useChatStore } from "../../store/chatStore";
import { sortChats } from "../../utils/chatUtils";

// Filter tabs shown under the search bar.
const filters = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "groups", label: "Groups" },
];

// ConversationList shows the user's conversations with search and filters.
function ConversationList({ onOpenContacts, onCreateGroup }) {
  // Local UI state for the list.
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  // Chat data and actions come from the Zustand store.
  const chats = useChatStore((state) => state.chats);
  const activeChatId = useChatStore((state) => state.activeChatId);
  const selectChat = useChatStore((state) => state.selectChat);

  // The current user is used for online status and the "You:" prefix.
  const currentUserId = useAuthStore((state) => state.user?.id);

  // Count all unread messages for the header badge.
  const totalUnread = chats.reduce((sum, chat) => sum + chat.unreadCount, 0);

  // Sort once per chats change, then filter the sorted list.
  const visibleChats = useMemo(() => {
    const sorted = sortChats(chats);
    const search = query.trim().toLowerCase();

    return sorted.filter((chat) => {
      if (filter === "unread" && chat.unreadCount === 0) return false;
      if (filter === "groups" && chat.type !== "group") return false;

      if (!search) return true;

      return (
        chat.name.toLowerCase().includes(search) ||
        chat.lastMessage.toLowerCase().includes(search)
      );
    });
  }, [chats, filter, query]);

  // A different message depending on why the list is empty.
  function getEmptyMessage() {
    if (query.trim()) {
      return `No conversations match "${query.trim()}".`;
    }
    if (filter === "unread") return "You are all caught up.";
    if (filter === "groups") return "No group conversations yet.";
    return "No conversations yet.";
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* Panel header */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 px-4 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">
            Chats
          </h1>

          {totalUnread > 0 && (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-indigo-600 px-1.5 text-[10px] font-bold text-white">
              {totalUnread}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            title="New group"
            aria-label="New group"
            onClick={onCreateGroup}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
          >
            <UsersRound size={20} />
          </button>

          <button
            type="button"
            title="New conversation"
            aria-label="New conversation"
            onClick={onOpenContacts}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
          >
            <MessageSquarePlus size={20} />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="shrink-0 border-b border-slate-200 p-3 dark:border-slate-800">
        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search conversations"
            aria-label="Search conversations"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
          />

          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-200"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Filter tabs */}
        <div className="mt-3 flex gap-1">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              aria-pressed={filter === item.id}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filter === item.id
                  ? "bg-indigo-600 text-white"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Conversation rows */}
      <div className="min-h-0 flex-1 overflow-y-auto">
        {visibleChats.length > 0 ? (
          visibleChats.map((chat) => (
            <ConversationItem
              key={chat.id}
              chat={chat}
              active={chat.id === activeChatId}
              currentUserId={currentUserId}
              onSelect={selectChat}
            />
          ))
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-center">
            <div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                No conversations found
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {getEmptyMessage()}
              </p>

              {(query || filter !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setFilter("all");
                  }}
                  className="mt-3 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                >
                  Show all conversations
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ConversationList;
