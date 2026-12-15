import test from "node:test";
import assert from "node:assert/strict";

import { installLocalStorage } from "./setup.js";

// Install the browser storage fake before the stores are imported.
const storage = installLocalStorage();

const { useAuthStore } = await import("../src/store/authStore.js");
const { useContactStore } = await import("../src/store/contactStore.js");
const { useNotificationStore } = await import(
  "../src/store/notificationStore.js"
);
const {
  DEFAULT_SETTINGS,
  useSettingsStore,
} = await import("../src/store/settingsStore.js");
const { CURRENT_USER_ID, currentUser, users } = await import("../src/data/users.js");
const { notifications: initialNotifications } = await import(
  "../src/data/notifications.js"
);

function resetAuth() {
  useAuthStore.setState({ user: null, isAuthenticated: false });
  storage.clear();
}

function resetContacts() {
  useContactStore.setState({
    contactIds: users
      .filter((user) => user.isContact && user.id !== CURRENT_USER_ID)
      .map((user) => user.id),
  });
}

function resetNotifications() {
  useNotificationStore.setState({ notifications: initialNotifications });
}

function resetSettings() {
  useSettingsStore.setState({ ...DEFAULT_SETTINGS });
}

// ---------------------------------------------------------
// Auth store
// ---------------------------------------------------------

test("email verification signs in and persists the demo session", async () => {
  resetAuth();

  const result = useAuthStore.getState().loginWithEmail("Test.User@Example.com");

  assert.equal(result.success, true);
  assert.equal(useAuthStore.getState().isAuthenticated, true);
  assert.equal(useAuthStore.getState().user.email, "test.user@example.com");
  assert.equal(useAuthStore.getState().user.emailVerified, true);
  assert.equal(useAuthStore.getState().user.name, currentUser.name);

  const saved = JSON.parse(storage.getItem("pulsechat-auth"));
  assert.equal(saved.state.isAuthenticated, true);
  assert.equal(saved.state.user.email, "test.user@example.com");
});

test("logout clears the session and stored auth data", async () => {
  useAuthStore.setState({
    user: { id: "user-1", name: "Ayesha Khan" },
    isAuthenticated: true,
  });

  useAuthStore.getState().logout();

  assert.equal(useAuthStore.getState().user, null);
  assert.equal(useAuthStore.getState().isAuthenticated, false);

  const saved = JSON.parse(storage.getItem("pulsechat-auth"));
  assert.equal(saved.state.user, null);
  assert.equal(saved.state.isAuthenticated, false);
});

test("updateProfile merges profile changes", async () => {
  useAuthStore.setState({
    user: { id: "user-1", name: "Ayesha Khan", username: "ayesha_k" },
    isAuthenticated: true,
  });

  useAuthStore.getState().updateProfile({ name: "Ayesha Test", about: "Hello" });

  assert.equal(useAuthStore.getState().user.name, "Ayesha Test");
  assert.equal(useAuthStore.getState().user.username, "ayesha_k");
  assert.equal(useAuthStore.getState().user.about, "Hello");

});

// ---------------------------------------------------------
// Contact store
// ---------------------------------------------------------

test("addContact adds new people but rejects duplicates, yourself, and unknown ids", () => {
  resetContacts();

  assert.equal(useContactStore.getState().addContact("user-9"), true);
  assert.ok(useContactStore.getState().contactIds.includes("user-9"));

  assert.equal(useContactStore.getState().addContact("user-9"), false);
  assert.equal(useContactStore.getState().addContact(CURRENT_USER_ID), false);
  assert.equal(useContactStore.getState().addContact("missing-user"), false);
});

test("removeContact removes existing contacts and reports missing ones", () => {
  resetContacts();

  assert.equal(useContactStore.getState().removeContact("user-2"), true);
  assert.equal(useContactStore.getState().contactIds.includes("user-2"), false);

  assert.equal(useContactStore.getState().removeContact("user-2"), false);
});

// ---------------------------------------------------------
// Notification store
// ---------------------------------------------------------

test("addNotification prepends an item and requires a title", () => {
  resetNotifications();

  assert.equal(useNotificationStore.getState().addNotification({}), null);
  assert.equal(
    useNotificationStore.getState().notifications.length,
    initialNotifications.length
  );

  const created = useNotificationStore.getState().addNotification({
    title: "Test alert",
    body: "Body",
    chatId: "chat-1",
    messageId: "msg-test",
  });

  assert.ok(created.id.startsWith("notif-local-"));
  assert.equal(created.read, false);
  assert.equal(
    useNotificationStore.getState().notifications[0].title,
    "Test alert"
  );
});

test("addNotification ignores a duplicate message notification and caps the list", () => {
  resetNotifications();

  useNotificationStore.getState().addNotification({
    title: "First",
    messageId: "msg-same",
  });
  useNotificationStore.getState().addNotification({
    title: "Duplicate",
    messageId: "msg-same",
  });

  const afterDuplicate = useNotificationStore.getState().notifications;
  assert.equal(afterDuplicate.length, initialNotifications.length + 1);
  assert.equal(afterDuplicate[0].title, "First");

  for (let index = 0; index < 50; index += 1) {
    useNotificationStore.getState().addNotification({
      title: `Bulk ${index}`,
      messageId: `msg-bulk-${index}`,
    });
  }

  assert.equal(useNotificationStore.getState().notifications.length, 40);
  assert.equal(
    useNotificationStore.getState().notifications[0].title,
    "Bulk 49"
  );
});

test("notification read actions update only the intended items", () => {
  resetNotifications();

  useNotificationStore.getState().markAsRead("notif-1");
  const afterOne = useNotificationStore
    .getState()
    .notifications.find((item) => item.id === "notif-1");
  assert.equal(afterOne.read, true);

  useNotificationStore.getState().markChatNotificationsAsRead("chat-3");
  assert.equal(
    useNotificationStore
      .getState()
      .notifications.find((item) => item.id === "notif-2").read,
    true
  );

  useNotificationStore.getState().markAllAsRead();
  assert.ok(
    useNotificationStore.getState().notifications.every((item) => item.read)
  );
});

test("clearRead and removeChatNotifications remove the right items", () => {
  resetNotifications();

  useNotificationStore.getState().markAsRead("notif-1");
  useNotificationStore.getState().clearRead();

  const afterClear = useNotificationStore.getState().notifications;
  assert.equal(
    afterClear.some((item) => item.id === "notif-1"),
    false
  );
  // Only the four initially unread notifications remain (minus the one just read).
  assert.equal(afterClear.length, 3);

  useNotificationStore.getState().removeChatNotifications("chat-3");
  assert.equal(
    useNotificationStore
      .getState()
      .notifications.some((item) => item.chatId === "chat-3"),
    false
  );
});

// ---------------------------------------------------------
// Settings store
// ---------------------------------------------------------

test("settings start with the documented defaults", () => {
  resetSettings();

  const settings = useSettingsStore.getState();
  assert.equal(settings.theme, "system");
  assert.equal(settings.messageNotifications, true);
  assert.equal(settings.groupNotifications, true);
  assert.equal(settings.showReadReceipts, true);
  assert.equal(settings.showOnlineStatus, true);
});

test("setTheme accepts valid themes, ignores invalid ones, and persists", () => {
  resetSettings();

  useSettingsStore.getState().setTheme("dark");
  assert.equal(useSettingsStore.getState().theme, "dark");

  const saved = JSON.parse(storage.getItem("pulsechat-settings"));
  assert.equal(saved.state.theme, "dark");

  useSettingsStore.getState().setTheme("purple");
  assert.equal(useSettingsStore.getState().theme, "dark");
});

test("updateSetting changes one preference and resetSettings restores defaults", () => {
  resetSettings();

  useSettingsStore.getState().updateSetting("messageNotifications", false);
  useSettingsStore.getState().updateSetting("showOnlineStatus", false);

  assert.equal(useSettingsStore.getState().messageNotifications, false);
  assert.equal(useSettingsStore.getState().showOnlineStatus, false);

  useSettingsStore.getState().resetSettings();

  assert.equal(useSettingsStore.getState().messageNotifications, true);
  assert.equal(useSettingsStore.getState().showOnlineStatus, true);
  assert.equal(useSettingsStore.getState().theme, "system");
});
