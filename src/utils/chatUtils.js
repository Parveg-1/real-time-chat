import {
  format,
  formatDistanceToNowStrict,
  isSameYear,
  isThisWeek,
  isToday,
  isYesterday,
} from "date-fns";

import { users } from "../data/users.js";

// Format a chat timestamp for the conversation list.
// Today       -> 2:35 PM
// Yesterday   -> Yesterday
// This week   -> Mon
// Older       -> Mar 4
export function formatChatTime(isoString) {
  if (!isoString) return "";

  const date = new Date(isoString);

  // Guard against an invalid date string.
  if (Number.isNaN(date.getTime())) return "";

  if (isToday(date)) return format(date, "h:mm a");
  if (isYesterday(date)) return "Yesterday";
  if (isThisWeek(date, { weekStartsOn: 1 })) return format(date, "EEE");

  return format(date, "MMM d");
}

// Pinned conversations stay at the top.
// Everything else is sorted by the newest message time.
// Conversations without messages go to the bottom.
export function sortChats(chats) {
  return [...chats].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;

    const timeA = a.lastMessageTime ? new Date(a.lastMessageTime).getTime() : 0;
    const timeB = b.lastMessageTime ? new Date(b.lastMessageTime).getTime() : 0;

    return timeB - timeA;
  });
}

// For a private chat, find the user who is not the signed-in user.
// Group chats return null because they do not have a single other person.
export function getOtherParticipant(chat, currentUserId) {
  if (chat.type !== "private") return null;

  const otherId = chat.participantIds.find((id) => id !== currentUserId);
  return users.find((user) => user.id === otherId) ?? null;
}

// Look up a user by id. Returns null when the user is missing.
export function getUserById(userId) {
  return users.find((user) => user.id === userId) ?? null;
}

// Format the time shown inside a message bubble.
export function formatMessageTime(isoString) {
  if (!isoString) return "";

  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";

  return format(date, "h:mm a");
}

// Format a date heading between groups of messages.
export function formatDateLabel(isoString) {
  if (!isoString) return "";

  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";

  if (isToday(date)) return "Today";
  if (isYesterday(date)) return "Yesterday";

  // Include the year only when it is not the current year.
  if (isSameYear(date, new Date())) return format(date, "EEEE, MMM d");

  return format(date, "MMM d, yyyy");
}

// Format the last seen time shown in the chat header.
export function formatLastSeen(isoString) {
  if (!isoString) return "Offline";

  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "Offline";

  return `Last seen ${formatDistanceToNowStrict(date, { addSuffix: true })}`;
}

// Format a notification timestamp as a short relative time.
// Examples: "5 minutes ago", "1 day ago".
export function formatRelativeTime(isoString) {
  if (!isoString) return "";

  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";

  return formatDistanceToNowStrict(date, { addSuffix: true });
}

// Group messages under date headings.
// Returns an array like:
// [{ key: "2026-12-01", date: "...", messages: [...] }]
export function groupMessagesByDate(messages) {
  return messages.reduce((groups, message) => {
    const key = format(new Date(message.createdAt), "yyyy-MM-dd");
    const lastGroup = groups.at(-1);

    if (lastGroup && lastGroup.key === key) {
      lastGroup.messages.push(message);
    } else {
      groups.push({
        key,
        date: message.createdAt,
        messages: [message],
      });
    }

    return groups;
  }, []);
}

// Short text used in reply previews and chat previews.
export function getMessagePreviewText(message) {
  if (!message) return "";

  if (message.type === "image") return "Photo";
  if (message.type === "video") return "Video";
  if (message.type === "file") {
    return message.attachment?.name || "File";
  }

  return message.text || "";
}
