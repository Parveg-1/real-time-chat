import { useMemo, useState } from "react";
import { Plus, Search, UsersRound, X } from "lucide-react";

import Avatar from "../common/Avatar";
import Button from "../common/Button";
import Modal from "../common/Modal";
import { useChatStore } from "../../store/chatStore";
import { sortChats } from "../../utils/chatUtils";

// GroupsModal lists the groups the user belongs to and offers a shortcut
// for creating a new one. The chat list still shows every conversation.
function GroupsModal({ isOpen, onClose, onCreateGroup }) {
  const [query, setQuery] = useState("");

  const chats = useChatStore((state) => state.chats);
  const activeChatId = useChatStore((state) => state.activeChatId);
  const selectChat = useChatStore((state) => state.selectChat);

  const groups = useMemo(() => {
    const search = query.trim().toLowerCase();

    return sortChats(chats)
      .filter((chat) => chat.type === "group")
      .filter(
        (chat) =>
          !search ||
          chat.name.toLowerCase().includes(search) ||
          (chat.about ?? "").toLowerCase().includes(search)
      );
  }, [chats, query]);

  function handleClose() {
    setQuery("");
    onClose();
  }

  function handleSelect(chatId) {
    selectChat(chatId);
    handleClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Groups" size="lg">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Open a group or start a new one with your contacts.
        </p>

        <Button size="sm" onClick={onCreateGroup} className="shrink-0">
          <Plus size={16} />
          Create group
        </Button>
      </div>

      <div className="relative mt-4">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search groups"
          aria-label="Search groups"
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
        />

        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear group search"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-200"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <div className="mt-4 space-y-1">
        {groups.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400">
              <UsersRound size={24} />
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
              {query.trim() ? "No groups found" : "No groups yet"}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {query.trim()
                ? `Nothing matches "${query.trim()}".`
                : "Create a group to start chatting together."}
            </p>
          </div>
        ) : (
          groups.map((chat) => (
            <button
              key={chat.id}
              type="button"
              onClick={() => handleSelect(chat.id)}
              aria-current={chat.id === activeChatId ? "true" : undefined}
              className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-left transition ${
                chat.id === activeChatId
                  ? "border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-500/10"
                  : "border-transparent hover:bg-slate-100 dark:hover:bg-slate-700"
              }`}
            >
              <Avatar src={chat.avatar} name={chat.name} size="md" />

              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5">
                  <span className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {chat.name}
                  </span>
                  {chat.unreadCount > 0 && (
                    <span className="grid h-4 min-w-4 place-items-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white">
                      {chat.unreadCount}
                    </span>
                  )}
                </span>
                <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                  {chat.participantIds.length} members
                  {chat.lastMessage ? ` · ${chat.lastMessage}` : ""}
                </span>
              </span>
            </button>
          ))
        )}
      </div>
    </Modal>
  );
}

export default GroupsModal;
