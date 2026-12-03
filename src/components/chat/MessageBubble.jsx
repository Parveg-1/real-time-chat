import {
  Check,
  CheckCheck,
  Download,
  FileText,
  Pin,
  Star,
} from "lucide-react";

import Avatar from "../common/Avatar";
import MessageActions from "./MessageActions";
import { useSettingsStore } from "../../store/settingsStore";
import {
  formatMessageTime,
  getMessagePreviewText,
  getUserById,
} from "../../utils/chatUtils";

// Shows the original message inside a reply bubble.
function ReplyPreview({ message, isOwn }) {
  const sender = getUserById(message.senderId);

  return (
    <div
      className={`mb-2 rounded-lg border-l-2 px-2 py-1 ${
        isOwn
          ? "border-white/70 bg-white/10"
          : "border-indigo-400 bg-indigo-50 dark:bg-indigo-500/10"
      }`}
    >
      <p
        className={`text-[11px] font-semibold ${
          isOwn ? "text-white" : "text-indigo-700 dark:text-indigo-300"
        }`}
      >
        {sender?.name ?? "Unknown user"}
      </p>
      <p
        className={`truncate text-[11px] ${
          isOwn ? "text-indigo-100" : "text-slate-500 dark:text-slate-400"
        }`}
      >
        {getMessagePreviewText(message)}
      </p>
    </div>
  );
}

// Shows an image, video, or file attached to a message.
function MediaAttachment({ message, isOwn, onViewImage }) {
  const { attachment, type } = message;

  if (!attachment) return null;

  if (type === "image") {
    return (
      <button
        type="button"
        onClick={() => onViewImage?.(message)}
        title="Open image"
        aria-label={`Open ${attachment.name}`}
        className="mb-2 block w-full overflow-hidden rounded-xl"
      >
        <img
          src={attachment.url}
          alt={attachment.name}
          loading="lazy"
          className="max-h-64 w-full object-cover transition hover:opacity-95"
        />
      </button>
    );
  }

  if (type === "video") {
    return (
      <video
        src={attachment.url}
        poster={attachment.thumbnail}
        controls
        preload="metadata"
        className="mb-2 max-h-64 w-full rounded-xl bg-black"
      />
    );
  }

  if (type === "file") {
    return (
      <a
        href={attachment.url}
        download={attachment.name}
        target="_blank"
        rel="noreferrer"
        className={`mb-2 flex items-center gap-3 rounded-xl p-2.5 transition ${
          isOwn
            ? "bg-white/15 hover:bg-white/20"
            : "bg-slate-100 hover:bg-slate-200 dark:bg-slate-700/60 dark:hover:bg-slate-700"
        }`}
      >
        <span
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
            isOwn
              ? "bg-white/20 text-white"
              : "bg-white text-indigo-600 dark:bg-slate-800 dark:text-indigo-300"
          }`}
        >
          <FileText size={18} />
        </span>

        <span className="min-w-0 flex-1">
          <span className="block truncate text-xs font-semibold">
            {attachment.name}
          </span>
          <span
            className={`text-[10px] ${
              isOwn ? "text-indigo-100" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {attachment.size}
          </span>
        </span>

        <Download size={16} className="shrink-0 opacity-70" />
      </a>
    );
  }

  return null;
}

// Sent, delivered, and read ticks for the user's own messages.
function MessageStatus({ status }) {
  if (status === "read") {
    return <CheckCheck size={13} className="text-sky-300" aria-label="Read" />;
  }

  if (status === "delivered") {
    return <CheckCheck size={13} className="opacity-80" aria-label="Delivered" />;
  }

  return <Check size={13} className="opacity-80" aria-label="Sent" />;
}

// One message bubble.
function MessageBubble({
  message,
  isOwn,
  showAvatar,
  showName,
  replyMessage,
  currentUserId,
  highlighted,
  onToggleReaction,
  onViewImage,
}) {
  const sender = getUserById(message.senderId);
  const showReadReceipts = useSettingsStore(
    (state) => state.showReadReceipts
  );

  return (
    <div
      id={`message-${message.id}`}
      className={`group flex gap-2 rounded-xl transition ${
        isOwn ? "justify-end" : "justify-start"
      } ${showAvatar ? "mt-4" : "mt-1"} ${
        highlighted
          ? "bg-amber-50 ring-2 ring-amber-300 dark:bg-amber-500/10 dark:ring-amber-500/40"
          : ""
      }`}
    >
      {/* Space for the avatar keeps messages aligned. */}
      {!isOwn && (
        <div className="w-8 shrink-0">
          {showAvatar && (
            <Avatar src={sender?.avatar} name={sender?.name} size="sm" />
          )}
        </div>
      )}

      <div
        className={`flex min-w-0 max-w-[85%] items-center gap-1 sm:max-w-[72%] ${
          isOwn ? "flex-row-reverse" : "flex-row"
        }`}
      >
        <div
          className={`flex min-w-0 flex-col ${
            isOwn ? "items-end" : "items-start"
          }`}
        >
          {/* Sender name is only needed in group chats. */}
          {showName && (
            <p className="mb-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
              {sender?.name ?? "Unknown user"}
            </p>
          )}

          <div
            className={`rounded-2xl px-3 py-2 text-sm shadow-sm ${
              isOwn
                ? "rounded-br-md bg-indigo-600 text-white"
                : "rounded-bl-md bg-white text-slate-800 dark:bg-slate-800 dark:text-slate-100"
            }`}
          >
            {message.forwarded && (
              <p
                className={`mb-1 text-[10px] font-semibold uppercase tracking-wide ${
                  isOwn
                    ? "text-indigo-200"
                    : "text-slate-400 dark:text-slate-500"
                }`}
              >
                Forwarded
              </p>
            )}

            {replyMessage && (
              <ReplyPreview message={replyMessage} isOwn={isOwn} />
            )}

            <MediaAttachment
              message={message}
              isOwn={isOwn}
              onViewImage={onViewImage}
            />

            {message.text && (
              <p className="whitespace-pre-wrap break-words">{message.text}</p>
            )}

            {/* Time, flags, and status */}
            <div
              className={`mt-1 flex items-center justify-end gap-1.5 text-[10px] ${
                isOwn
                  ? "text-indigo-200"
                  : "text-slate-400 dark:text-slate-500"
              }`}
            >
              {message.pinned && <Pin size={11} aria-label="Pinned message" />}
              {message.starred && (
                <Star size={11} aria-label="Starred message" />
              )}
              {message.edited && <span>(edited)</span>}
              <span>{formatMessageTime(message.createdAt)}</span>
              {isOwn && showReadReceipts && (
                <MessageStatus status={message.status} />
              )}
            </div>
          </div>

          {/* Reaction chips toggle the current user's reaction. */}
          {message.reactions.length > 0 && (
            <div
              className={`mt-1 flex flex-wrap gap-1 ${
                isOwn ? "justify-end" : "justify-start"
              }`}
            >
              {message.reactions.map((reaction) => {
                const active = reaction.userIds.includes(currentUserId);

                return (
                  <button
                    key={reaction.emoji}
                    type="button"
                    onClick={() => onToggleReaction(reaction.emoji)}
                    title={
                      active
                        ? "Remove your reaction"
                        : `React with ${reaction.emoji}`
                    }
                    aria-pressed={active}
                    className={`flex items-center gap-0.5 rounded-full border px-1.5 py-0.5 text-xs shadow-sm transition ${
                      active
                        ? "border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-400/50 dark:bg-indigo-500/20 dark:text-indigo-200"
                        : "border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
                    }`}
                  >
                    {reaction.emoji}
                    {reaction.userIds.length > 1 && (
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">
                        {reaction.userIds.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Actions stay visible on touch screens and appear on hover on desktop. */}
        <div className="self-center transition lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100">
          <MessageActions message={message} isOwn={isOwn} />
        </div>
      </div>
    </div>
  );
}

export default MessageBubble;
