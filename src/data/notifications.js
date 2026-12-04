import { daysAgo, minutesAgo } from "../utils/mockTime.js";

// Mock notifications for the frontend-only phase.
//
// Each notification has:
// - id: unique notification id
// - type: "message", "group", "media", "contact", or "system"
// - title: the main line shown in the notification card
// - body: a short description or message preview
// - actorId: the person who caused it, or null for system notices
// - chatId: the conversation to open, or null
// - messageId: the message to highlight, or null
// - createdAt: an ISO date string
// - read: whether the user has already seen it
//
// Notifications are ordered from newest to oldest.

export const notifications = [
  {
    id: "notif-1",
    type: "message",
    title: "Narendra Modi",
    body: "The new layout looks great!",
    actorId: "user-2",
    chatId: "chat-1",
    messageId: "msg-8",
    createdAt: minutesAgo(5),
    read: false,
  },
  {
    id: "notif-2",
    type: "group",
    title: "Civic Design Team",
    body: "Rahul Gandhi: I will share the final draft after lunch.",
    actorId: "user-3",
    chatId: "chat-3",
    messageId: "msg-19",
    createdAt: minutesAgo(18),
    read: false,
  },
  {
    id: "notif-3",
    type: "media",
    title: "Donald Trump",
    body: "Shared a video walkthrough: walkthrough.mp4",
    actorId: "user-4",
    chatId: "chat-4",
    messageId: "msg-23",
    createdAt: minutesAgo(35),
    read: false,
  },
  {
    id: "notif-4",
    type: "message",
    title: "Sundar Pichai",
    body: "Can't wait to see it. Let me know if you need feedback.",
    actorId: "user-7",
    chatId: "chat-8",
    messageId: "msg-37",
    createdAt: daysAgo(1, 5, 40),
    read: false,
  },
  {
    id: "notif-5",
    type: "contact",
    title: "New contact",
    body: "Jeff Bezos is now on PulseChat.",
    actorId: "user-9",
    chatId: null,
    messageId: null,
    createdAt: daysAgo(1, 2),
    read: true,
  },
  {
    id: "notif-6",
    type: "system",
    title: "Welcome to PulseChat",
    body: "Your demo workspace is ready. Try group chats and media sharing.",
    actorId: null,
    chatId: null,
    messageId: null,
    createdAt: daysAgo(3),
    read: true,
  },
];
