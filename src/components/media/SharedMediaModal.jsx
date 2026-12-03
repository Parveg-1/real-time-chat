import { useMemo, useState } from "react";
import { FileText, Image as ImageIcon, Search, Video, X } from "lucide-react";

import Modal from "../common/Modal";
import { useChatStore } from "../../store/chatStore";
import { formatChatTime } from "../../utils/chatUtils";

// Filters shown at the top of the shared media dialog.
const filters = [
  { id: "all", label: "All", icon: null },
  { id: "image", label: "Photos", icon: ImageIcon },
  { id: "video", label: "Videos", icon: Video },
  { id: "file", label: "Files", icon: FileText },
];

// One card in the media grid.
function MediaCard({ item, onSelect }) {
  const { message, chat } = item;

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="group overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition hover:border-indigo-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:hover:border-indigo-500/60"
    >
      {/* Preview area */}
      {message.type === "image" ? (
        <img
          src={message.attachment.url}
          alt={message.attachment.name}
          loading="lazy"
          className="h-28 w-full object-cover transition group-hover:opacity-95"
        />
      ) : (
        <div
          className={`grid h-28 w-full place-items-center ${
            message.type === "video"
              ? "bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300"
              : "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300"
          }`}
        >
          {message.type === "video" ? (
            <Video size={30} />
          ) : (
            <FileText size={30} />
          )}
        </div>
      )}

      <div className="p-2.5">
        <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
          {message.attachment.name}
        </p>
        <p className="mt-0.5 truncate text-[10px] text-slate-500 dark:text-slate-400">
          {chat.name} · {formatChatTime(message.createdAt)}
        </p>
      </div>
    </button>
  );
}

// SharedMediaModal lists every image, video, and file that has been sent.
// Selecting an item opens its conversation and highlights the message.
function SharedMediaModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const messages = useChatStore((state) => state.messages);
  const chats = useChatStore((state) => state.chats);
  const selectChat = useChatStore((state) => state.selectChat);
  const highlightMessage = useChatStore((state) => state.highlightMessage);

  // Every message with an attachment, newest first.
  const mediaItems = useMemo(() => {
    return messages
      .filter((message) => message.attachment)
      .map((message) => ({
        message,
        chat: chats.find((item) => item.id === message.chatId) ?? null,
      }))
      .filter((item) => item.chat)
      .sort((a, b) => new Date(b.message.createdAt) - new Date(a.message.createdAt));
  }, [messages, chats]);

  const counts = useMemo(
    () => ({
      all: mediaItems.length,
      image: mediaItems.filter((item) => item.message.type === "image").length,
      video: mediaItems.filter((item) => item.message.type === "video").length,
      file: mediaItems.filter((item) => item.message.type === "file").length,
    }),
    [mediaItems]
  );

  // Apply the active tab and the search text.
  const visibleItems = useMemo(() => {
    const search = query.trim().toLowerCase();

    return mediaItems
      .filter((item) => filter === "all" || item.message.type === filter)
      .filter(
        (item) =>
          !search ||
          item.message.attachment.name.toLowerCase().includes(search) ||
          item.chat.name.toLowerCase().includes(search) ||
          (item.message.text ?? "").toLowerCase().includes(search)
      );
  }, [filter, mediaItems, query]);

  function handleClose() {
    setQuery("");
    setFilter("all");
    onClose();
  }

  function handleSelect(item) {
    // selectChat clears the highlight, so highlight after selecting.
    selectChat(item.chat.id);
    highlightMessage(item.message.id);
    handleClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Shared media"
      size="xl"
    >
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Browse the photos, videos, and files shared across your conversations.
      </p>

      {/* Search */}
      <div className="relative mt-4">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by file, chat, or caption"
          aria-label="Search shared media"
          autoFocus
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
        />

        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear media search"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-200"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Type filters */}
      <div className="mt-3 flex flex-wrap gap-1">
        {filters.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              aria-pressed={filter === item.id}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filter === item.id
                  ? "bg-indigo-600 text-white"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-200"
              }`}
            >
              {Icon && <Icon size={13} />}
              {item.label} ({counts[item.id]})
            </button>
          );
        })}
      </div>

      {/* Results */}
      <div className="mt-4">
        {visibleItems.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {visibleItems.map((item) => (
              <MediaCard
                key={item.message.id}
                item={item}
                onSelect={handleSelect}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400">
              <ImageIcon size={24} />
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
              No media found
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {query.trim()
                ? `Nothing matches "${query.trim()}".`
                : "Share a photo, video, or document to see it here."}
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
}

export default SharedMediaModal;
