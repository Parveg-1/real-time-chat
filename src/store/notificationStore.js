import { create } from "zustand";

import { notifications as initialNotifications } from "../data/notifications.js";

// Keep the demo list short so the panel stays easy to scan.
const MAX_NOTIFICATIONS = 40;

// Used to build unique ids for notifications created while the app runs.
let notificationCounter = 0;

// The notification store holds the bell menu's list.
// Unread counts are derived from this list in the components that need them.
export const useNotificationStore = create((set) => ({
  // State
  notifications: initialNotifications,

  // Action: add a new notification to the top of the list.
  // This is used when a simulated reply arrives in another conversation.
  addNotification: (notification) => {
    if (!notification?.title) return null;

    notificationCounter += 1;

    const newNotification = {
      id: `notif-local-${Date.now()}-${notificationCounter}`,
      type: "message",
      body: "",
      actorId: null,
      chatId: null,
      messageId: null,
      createdAt: new Date().toISOString(),
      read: false,
      ...notification,
    };

    set((state) => {
      // Do not add the same message notification twice.
      const duplicate = state.notifications.some(
        (item) =>
          newNotification.messageId &&
          item.messageId === newNotification.messageId
      );

      if (duplicate) return state;

      return {
        notifications: [newNotification, ...state.notifications].slice(
          0,
          MAX_NOTIFICATIONS
        ),
      };
    });

    return newNotification;
  },

  // Action: mark one notification as read.
  markAsRead: (notificationId) =>
    set((state) => ({
      notifications: state.notifications.map((item) =>
        item.id === notificationId && !item.read
          ? { ...item, read: true }
          : item
      ),
    })),

  // Action: mark every notification as read.
  markAllAsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((item) =>
        item.read ? item : { ...item, read: true }
      ),
    })),

  // Action: mark a conversation's notifications as read.
  // Opening a chat should clear its notification badges too.
  markChatNotificationsAsRead: (chatId) =>
    set((state) => ({
      notifications: state.notifications.map((item) =>
        item.chatId === chatId && !item.read
          ? { ...item, read: true }
          : item
      ),
    })),

  // Action: remove notifications that are already read.
  clearRead: () =>
    set((state) => ({
      notifications: state.notifications.filter((item) => !item.read),
    })),

  // Action: remove every notification that belongs to one conversation.
  // Used when the user leaves a group so no stale notification remains.
  removeChatNotifications: (chatId) =>
    set((state) => ({
      notifications: state.notifications.filter(
        (item) => item.chatId !== chatId
      ),
    })),
}));
