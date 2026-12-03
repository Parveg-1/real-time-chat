import { BellOff, FileText, Image, Pin, Video } from "lucide-react";

import Avatar from "../common/Avatar";
import { formatChatTime, getOtherParticipant } from "../../utils/chatUtils";

// A small icon that shows what kind of last message the chat has.
function MessageTypeIcon({ type }) {
  if (type === "image") return <Image size={12} className="shrink-0" />;
  if (type === "video") return <Video size={12} className="shrink-0" />;
  if (type === "file") return <FileText size={12} className="shrink-0" />;
  return null;
}

// One row in the conversation list.
function ConversationItem({ chat, active, currentUserId, onSelect }) {
  // Private chats can show the other person's online status.
  const otherUser = getOtherParticipant(chat, currentUserId);

  // Show "You:" when the signed-in user sent the last message.
  const previewPrefix =
    chat.lastMessageSenderId === currentUserId ? "You: " : "";

  return (
    <button
      type="button"
      onClick={() => onSelect(chat.id)}
      aria-current={active ? "true" : undefined}
      className={`flex w-full items-center gap-3 border-b border-slate-100 px-4 py-3 text-left transition dark:border-slate-800/70 ${
        active
          ? "bg-indigo-50 dark:bg-indigo-500/10"
          : "hover:bg-slate-50 dark:hover:bg-slate-800/60"
      }`}
    >
      <Avatar
        src={chat.avatar}
        name={chat.name}
        size="md"
        online={otherUser?.online}
        showStatus={chat.type === "private"}
      />

      <div className="min-w-0 flex-1">
        {/* Name, badges, and time */}
        <div className="flex items-center gap-1.5">
          <p
            className={`truncate text-sm font-semibold ${
              active
                ? "text-indigo-700 dark:text-indigo-300"
                : "text-slate-900 dark:text-white"
            }`}
          >
            {chat.name}
          </p>

          {chat.pinned && (
            <Pin
              size={12}
              className="shrink-0 text-slate-400"
              aria-label="Pinned chat"
            />
          )}

          {chat.muted && (
            <BellOff
              size={12}
              className="shrink-0 text-slate-400"
              aria-label="Muted chat"
            />
          )}

          <span className="ml-auto shrink-0 text-[11px] text-slate-400 dark:text-slate-500">
            {formatChatTime(chat.lastMessageTime)}
          </span>
        </div>

        {/* Preview and unread badge */}
        <div className="mt-1 flex items-center gap-2">
          <p className="flex min-w-0 flex-1 items-center gap-1 truncate text-xs text-slate-500 dark:text-slate-400">
            <MessageTypeIcon type={chat.lastMessageType} />
            <span className="truncate">
              {previewPrefix}
              {chat.lastMessage}
            </span>
          </p>

          {chat.unreadCount > 0 && (
            <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-indigo-600 px-1.5 text-[10px] font-bold text-white">
              {chat.unreadCount > 99 ? "99+" : chat.unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

export default ConversationItem;
