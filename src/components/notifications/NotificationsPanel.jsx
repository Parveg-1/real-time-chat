import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  BellOff,
  CheckCheck,
  Image,
  MessageCircle,
  Sparkles,
  UserPlus,
  UsersRound,
  X,
} from "lucide-react";

import Avatar from "../common/Avatar";
import { useChatStore } from "../../store/chatStore";
import { useNotificationStore } from "../../store/notificationStore";
import {
  formatRelativeTime,
  getUserById,
} from "../../utils/chatUtils";

// The tabs at the top of the notification panel.
const tabs = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
];

// Every notification type gets an icon and a color.
const typeStyles = {
  message: {
    icon: MessageCircle,
    className:
      "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300",
  },
  group: {
    icon: UsersRound,
    className:
      "bg-violet-100 text-violet-600 dark:bg-violet-500/20 dark:text-violet-300",
  },
  media: {
    icon: Image,
    className: "bg-sky-100 text-sky-600 dark:bg-sky-500/20 dark:text-sky-300",
  },
  contact: {
    icon: UserPlus,
    className:
      "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300",
  },
  system: {
    icon: Sparkles,
    className:
      "bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300",
  },
};

// The avatar or icon shown on the left of a notification card.
function NotificationAvatar({ notification, chat }) {
  const style = typeStyles[notification.type] ?? typeStyles.system;
  const Icon = style.icon;
  const actor = getUserById(notification.actorId);

  // System notices do not belong to a person, so use a larger icon.
  if (notification.type === "system") {
    return (
      <span
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${style.className}`}
      >
        <Icon size={19} />
      </span>
    );
  }

  // Group activity uses the group avatar.
  const avatarSrc =
    notification.type === "group" ? chat?.avatar : actor?.avatar;
  const avatarName =
    notification.type === "group" ? chat?.name : actor?.name ?? "Unknown";

  return (
    <span className="relative shrink-0">
      <Avatar src={avatarSrc} name={avatarName} size="md" />

      <span
        className={`absolute -bottom-0.5 -right-0.5 grid h-5 w-5 place-items-center rounded-full ring-2 ring-white dark:ring-slate-900 ${style.className}`}
      >
        <Icon size={11} />
      </span>
    </span>
  );
}

// One row in the notification list.
function NotificationItem({ notification, chat, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(notification)}
      className={`flex w-full items-start gap-3 border-b border-slate-100 px-4 py-3 text-left transition last:border-b-0 dark:border-slate-800 ${
        notification.read
          ? "hover:bg-slate-50 dark:hover:bg-slate-800/60"
          : "bg-indigo-50/70 hover:bg-indigo-50 dark:bg-indigo-500/10 dark:hover:bg-indigo-500/15"
      }`}
    >
      <NotificationAvatar notification={notification} chat={chat} />

      <span className="min-w-0 flex-1">
        <span className="flex items-start gap-2">
          <span
            className={`min-w-0 flex-1 truncate text-sm ${
              notification.read
                ? "font-medium text-slate-700 dark:text-slate-300"
                : "font-semibold text-slate-900 dark:text-white"
            }`}
          >
            {notification.title}
          </span>

          <span className="mt-0.5 flex shrink-0 items-center gap-1.5">
            {!notification.read && (
              <span
                className="h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-400"
                aria-label="Unread"
              />
            )}
            <span className="whitespace-nowrap text-[10px] text-slate-400 dark:text-slate-500">
              {formatRelativeTime(notification.createdAt)}
            </span>
          </span>
        </span>

        <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {notification.body}
        </span>
      </span>
    </button>
  );
}

// NotificationsPanel is the dropdown/flyout opened by the sidebar bell.
// It lists notifications, shows unread counts, and opens the related chat.
function NotificationsPanel({ onClose }) {
  const [tab, setTab] = useState("all");

  const notifications = useNotificationStore((state) => state.notifications);
  const markAsRead = useNotificationStore((state) => state.markAsRead);
  const markAllAsRead = useNotificationStore((state) => state.markAllAsRead);
  const clearRead = useNotificationStore((state) => state.clearRead);

  const chats = useChatStore((state) => state.chats);
  const selectChat = useChatStore((state) => state.selectChat);
  const highlightMessage = useChatStore((state) => state.highlightMessage);

  // Close on Escape and stop the page behind the panel from scrolling.
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.read).length,
    [notifications]
  );
  const readCount = notifications.length - unreadCount;

  const visibleNotifications = useMemo(
    () =>
      tab === "unread"
        ? notifications.filter((item) => !item.read)
        : notifications,
    [notifications, tab]
  );

  // A notification can point to a conversation and a message.
  function handleSelect(notification) {
    markAsRead(notification.id);

    // Ignore a target conversation that no longer exists.
    const targetChat = chats.find((chat) => chat.id === notification.chatId);

    if (targetChat) {
      // selectChat clears the highlight, so highlight afterwards.
      selectChat(targetChat.id);

      if (notification.messageId) {
        highlightMessage(notification.messageId);
      }
    }

    onClose();
  }

  return (
    <div className="fixed inset-0 z-[60]">
      {/* The backdrop closes the panel and keeps focus on the notification UI. */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close notifications"
        className="absolute inset-0 bg-slate-950/40 lg:bg-transparent"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="notifications-title"
        className="absolute inset-x-3 top-20 bottom-3 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900 lg:bottom-auto lg:left-24 lg:right-auto lg:top-24 lg:max-h-[75vh] lg:w-96"
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white">
              <Bell size={18} />

              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white ring-2 ring-white dark:ring-slate-900">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </span>

            <div>
              <h2
                id="notifications-title"
                className="text-sm font-bold text-slate-900 dark:text-white"
              >
                Notifications
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {unreadCount > 0
                  ? `${unreadCount} unread`
                  : "You are all caught up"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllAsRead}
                title="Mark all as read"
                aria-label="Mark all notifications as read"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
              >
                <CheckCheck size={17} />
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              title="Close notifications"
              aria-label="Close notifications"
              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X size={17} />
            </button>
          </div>
        </div>

        {/* Tabs and counts */}
        <div className="flex shrink-0 gap-1 border-b border-slate-200 px-3 py-2 dark:border-slate-800">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              aria-pressed={tab === item.id}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                tab === item.id
                  ? "bg-indigo-600 text-white"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              }`}
            >
              {item.label} ({item.id === "unread" ? unreadCount : notifications.length})
            </button>
          ))}
        </div>

        {/* Notification list */}
        <div className="min-h-0 flex-1 overflow-y-auto">
          {visibleNotifications.length > 0 ? (
            visibleNotifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                chat={chats.find((chat) => chat.id === notification.chatId)}
                onSelect={handleSelect}
              />
            ))
          ) : (
            <div className="flex h-full min-h-56 flex-col items-center justify-center px-6 py-10 text-center">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                <BellOff size={24} />
              </div>
              <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                {tab === "unread" ? "No unread notifications" : "No notifications"}
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {tab === "unread"
                  ? "You have read everything here."
                  : "New message and group activity will appear here."}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-t border-slate-200 px-4 py-2 dark:border-slate-800">
          <p className="text-[11px] text-slate-400 dark:text-slate-500">
            {notifications.length} total
          </p>

          {readCount > 0 && (
            <button
              type="button"
              onClick={clearRead}
              className="rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              Clear read
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

export default NotificationsPanel;
