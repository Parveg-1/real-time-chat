import test from "node:test";
import assert from "node:assert/strict";

import { installLocalStorage } from "./setup.js";

// The stores use localStorage through Zustand's persist middleware.
installLocalStorage();

const { useChatStore } = await import("../src/store/chatStore.js");
const { useNotificationStore } = await import(
  "../src/store/notificationStore.js"
);
const { useSettingsStore, DEFAULT_SETTINGS } = await import(
  "../src/store/settingsStore.js"
);
const { chats: initialChats } = await import("../src/data/chats.js");
const { messages: initialMessages } = await import("../src/data/messages.js");
const { notifications: initialNotifications } = await import(
  "../src/data/notifications.js"
);

// Copy the mock data so a test can never change the imported arrays.
function resetChatStore() {
  useChatStore.setState({
    chats: initialChats.map((chat) => ({
      ...chat,
      participantIds: [...chat.participantIds],
      adminIds: chat.adminIds ? [...chat.adminIds] : undefined,
    })),
    messages: initialMessages.map((message) => ({
      ...message,
      reactions: message.reactions.map((reaction) => ({
        ...reaction,
        userIds: [...reaction.userIds],
      })),
    })),
    activeChatId: null,
    highlightedMessageId: null,
    typingByChatId: {},
    replyingToMessageId: null,
    editingMessageId: null,
  });

  useNotificationStore.setState({ notifications: initialNotifications });
  useSettingsStore.setState({ ...DEFAULT_SETTINGS });
}

function getChat(chatId) {
  return useChatStore.getState().chats.find((chat) => chat.id === chatId);
}

function getMessage(messageId) {
  return useChatStore.getState().messages.find((message) => message.id === messageId);
}

// ---------------------------------------------------------
// Selection, unread badges, and composer actions
// ---------------------------------------------------------

test("selectChat opens a chat, clears its unread count and notifications", () => {
  resetChatStore();

  assert.equal(getChat("chat-1").unreadCount, 2);
  assert.equal(
    useNotificationStore
      .getState()
      .notifications.find((item) => item.id === "notif-1").read,
    false
  );

  useChatStore.getState().selectChat("chat-1");

  assert.equal(useChatStore.getState().activeChatId, "chat-1");
  assert.equal(getChat("chat-1").unreadCount, 0);
  assert.equal(
    useNotificationStore
      .getState()
      .notifications.find((item) => item.id === "notif-1").read,
    true
  );
});

test("selectChat resets the highlight and composer state", () => {
  resetChatStore();

  useChatStore.setState({
    highlightedMessageId: "msg-1",
    replyingToMessageId: "msg-1",
    editingMessageId: "msg-2",
  });

  useChatStore.getState().selectChat("chat-2");

  assert.equal(useChatStore.getState().highlightedMessageId, null);
  assert.equal(useChatStore.getState().replyingToMessageId, null);
  assert.equal(useChatStore.getState().editingMessageId, null);
});

test("markChatAsRead only changes the requested chat", () => {
  resetChatStore();

  useChatStore.getState().markChatAsRead("chat-3");

  assert.equal(getChat("chat-3").unreadCount, 0);
  assert.equal(getChat("chat-1").unreadCount, 2);
});

test("reply, edit, and cancel actions change the composer target", () => {
  resetChatStore();

  useChatStore.getState().startReply("msg-1");
  assert.equal(useChatStore.getState().replyingToMessageId, "msg-1");
  assert.equal(useChatStore.getState().editingMessageId, null);

  useChatStore.getState().startEdit("msg-2");
  assert.equal(useChatStore.getState().editingMessageId, "msg-2");
  assert.equal(useChatStore.getState().replyingToMessageId, null);

  useChatStore.getState().cancelComposerAction();
  assert.equal(useChatStore.getState().editingMessageId, null);
  assert.equal(useChatStore.getState().replyingToMessageId, null);
});

test("closeChat and message highlight helpers update their state", () => {
  resetChatStore();

  useChatStore.getState().selectChat("chat-1");
  useChatStore.getState().highlightMessage("msg-3");
  assert.equal(useChatStore.getState().highlightedMessageId, "msg-3");

  useChatStore.getState().clearHighlight();
  assert.equal(useChatStore.getState().highlightedMessageId, null);

  useChatStore.setState({
    replyingToMessageId: "msg-1",
    editingMessageId: "msg-2",
  });
  useChatStore.getState().closeChat();

  assert.equal(useChatStore.getState().activeChatId, null);
  assert.equal(useChatStore.getState().replyingToMessageId, null);
  assert.equal(useChatStore.getState().editingMessageId, null);
});

// ---------------------------------------------------------
// Private chats and groups
// ---------------------------------------------------------

test("startChatWithUser reuses an existing private conversation", () => {
  resetChatStore();

  const chat = useChatStore.getState().startChatWithUser("user-3", "user-1");

  assert.equal(chat.id, "chat-2");
  assert.equal(useChatStore.getState().activeChatId, "chat-2");
  assert.equal(useChatStore.getState().chats.length, initialChats.length);
});

test("startChatWithUser creates and selects a new private chat", () => {
  resetChatStore();

  const chat = useChatStore.getState().startChatWithUser("user-9", "user-1");

  assert.ok(chat.id.startsWith("chat-local-"));
  assert.equal(chat.name, "Jeff Bezos");
  assert.deepEqual(chat.participantIds, ["user-1", "user-9"]);
  assert.equal(useChatStore.getState().chats[0].id, chat.id);
  assert.equal(useChatStore.getState().activeChatId, chat.id);

  // Asking again finds the chat that was just created.
  const again = useChatStore.getState().startChatWithUser("user-9", "user-1");
  assert.equal(again.id, chat.id);
  assert.equal(useChatStore.getState().chats.length, initialChats.length + 1);
});

test("startChatWithUser rejects missing users and yourself", () => {
  resetChatStore();

  assert.equal(useChatStore.getState().startChatWithUser("user-1", "user-1"), null);
  assert.equal(useChatStore.getState().startChatWithUser("missing", "user-1"), null);
  assert.equal(useChatStore.getState().startChatWithUser("user-3", null), null);
});

test("createGroup trims values, removes duplicates, and makes you admin", () => {
  resetChatStore();

  const group = useChatStore.getState().createGroup({
    name: "  Test Crew  ",
    about: "  A test group  ",
    participantIds: ["user-2", "user-2", "user-1", "missing", "user-3"],
    currentUserId: "user-1",
  });

  assert.equal(group.name, "Test Crew");
  assert.equal(group.about, "A test group");
  assert.deepEqual(group.participantIds, ["user-1", "user-2", "user-3"]);
  assert.deepEqual(group.adminIds, ["user-1"]);
  assert.ok(group.avatar.includes("ui-avatars.com"));
  assert.equal(useChatStore.getState().activeChatId, group.id);
});

test("createGroup rejects an empty name or no valid members", () => {
  resetChatStore();

  assert.equal(
    useChatStore.getState().createGroup({
      name: "   ",
      participantIds: ["user-2"],
      currentUserId: "user-1",
    }),
    null
  );

  assert.equal(
    useChatStore.getState().createGroup({
      name: "No members",
      participantIds: ["user-1", "missing"],
      currentUserId: "user-1",
    }),
    null
  );
});

test("group admins can add and remove members", () => {
  resetChatStore();

  assert.equal(
    useChatStore.getState().addGroupMember("chat-3", "user-8", "user-1"),
    true
  );
  assert.ok(getChat("chat-3").participantIds.includes("user-8"));

  assert.equal(
    useChatStore.getState().addGroupMember("chat-3", "user-8", "user-1"),
    false
  );

  assert.equal(
    useChatStore.getState().removeGroupMember("chat-3", "user-8", "user-1"),
    true
  );
  assert.equal(getChat("chat-3").participantIds.includes("user-8"), false);
});

test("group member changes reject non-admins and invalid targets", () => {
  resetChatStore();

  // user-3 is a member of chat-3 but not an admin.
  assert.equal(
    useChatStore.getState().addGroupMember("chat-3", "user-8", "user-3"),
    false
  );
  assert.equal(
    useChatStore.getState().removeGroupMember("chat-3", "user-2", "user-3"),
    false
  );

  // Admins cannot remove themselves, remove missing people, or edit private chats.
  assert.equal(
    useChatStore.getState().removeGroupMember("chat-3", "user-1", "user-1"),
    false
  );
  assert.equal(
    useChatStore.getState().removeGroupMember("chat-3", "missing", "user-1"),
    false
  );
  assert.equal(
    useChatStore.getState().addGroupMember("chat-1", "user-8", "user-1"),
    false
  );
});

test("leaveGroup removes the chat, its messages, typing, and notifications", () => {
  resetChatStore();

  useChatStore.setState({
    activeChatId: "chat-3",
    typingByChatId: { "chat-3": "user-2" },
    replyingToMessageId: "msg-17",
    highlightedMessageId: "msg-19",
  });

  const result = useChatStore.getState().leaveGroup("chat-3", "user-1");

  assert.equal(result, true);
  assert.equal(getChat("chat-3"), undefined);
  assert.equal(
    useChatStore.getState().messages.some((message) => message.chatId === "chat-3"),
    false
  );
  assert.equal(useChatStore.getState().activeChatId, null);
  assert.equal(useChatStore.getState().typingByChatId["chat-3"], undefined);
  assert.equal(useChatStore.getState().replyingToMessageId, null);
  assert.equal(useChatStore.getState().highlightedMessageId, null);
  assert.equal(
    useNotificationStore
      .getState()
      .notifications.some((item) => item.chatId === "chat-3"),
    false
  );
});

test("leaveGroup rejects private chats and unknown groups", () => {
  resetChatStore();

  assert.equal(useChatStore.getState().leaveGroup("chat-1", "user-1"), false);
  assert.equal(useChatStore.getState().leaveGroup("missing", "user-1"), false);
});

// ---------------------------------------------------------
// Incoming messages and notifications
// ---------------------------------------------------------

test("receiveMessage in the open chat creates no notification", () => {
  resetChatStore();

  useChatStore.getState().selectChat("chat-1");
  const beforeCount = useChatStore.getState().messages.length;
  const beforeNotifications = useNotificationStore.getState().notifications.length;

  const message = useChatStore
    .getState()
    .receiveMessage("chat-1", "user-2", "  Incoming message  ");

  assert.equal(message.text, "Incoming message");
  assert.equal(message.status, "read");
  assert.equal(useChatStore.getState().messages.length, beforeCount + 1);
  assert.equal(getChat("chat-1").unreadCount, 0);
  assert.equal(
    useNotificationStore.getState().notifications.length,
    beforeNotifications
  );

  // Earlier messages sent by the current user are marked as read.
  assert.equal(getMessage("msg-2").status, "read");
  assert.equal(getMessage("msg-4").status, "read");
});

test("receiveMessage in another chat adds unread counts and a notification", () => {
  resetChatStore();

  useChatStore.getState().selectChat("chat-2");
  const beforeNotifications = useNotificationStore.getState().notifications.length;

  const message = useChatStore
    .getState()
    .receiveMessage("chat-1", "user-2", "A new reply");

  assert.equal(message.status, "delivered");
  assert.equal(getChat("chat-1").unreadCount, 3);
  assert.equal(getChat("chat-1").lastMessage, "A new reply");
  assert.equal(getChat("chat-1").lastMessageSenderId, "user-2");

  const notifications = useNotificationStore.getState().notifications;
  assert.equal(notifications.length, beforeNotifications + 1);
  assert.ok(notifications[0].id.startsWith("notif-local-"));
  assert.equal(notifications[0].title, "Narendra Modi");
  assert.equal(notifications[0].body, "A new reply");
  assert.equal(notifications[0].chatId, "chat-1");
  assert.equal(notifications[0].messageId, message.id);
  assert.equal(notifications[0].read, false);
});

test("receiveMessage respects muted chats, group settings, and message settings", () => {
  resetChatStore();

  useChatStore.getState().selectChat("chat-2");

  // chat-5 is muted, so it gets an unread badge but no notification.
  let before = useNotificationStore.getState().notifications.length;
  useChatStore.getState().receiveMessage("chat-5", "user-5", "Muted reply");
  assert.equal(getChat("chat-5").unreadCount, 1);
  assert.equal(useNotificationStore.getState().notifications.length, before);

  // Group notifications can be turned off separately.
  useSettingsStore.getState().updateSetting("groupNotifications", false);
  before = useNotificationStore.getState().notifications.length;
  useChatStore.getState().receiveMessage("chat-6", "user-3", "Group reply");
  assert.equal(useNotificationStore.getState().notifications.length, before);
  assert.equal(getChat("chat-6").unreadCount, 4);

  // A private message still notifies while group alerts are off.
  useChatStore.getState().receiveMessage("chat-8", "user-7", "Private reply");
  assert.equal(
    useNotificationStore.getState().notifications.length,
    before + 1
  );

  // Turning message notifications off suppresses everything.
  useSettingsStore.getState().updateSetting("messageNotifications", false);
  before = useNotificationStore.getState().notifications.length;
  useChatStore.getState().receiveMessage("chat-4", "user-4", "No alert");
  assert.equal(useNotificationStore.getState().notifications.length, before);
  assert.equal(getChat("chat-4").unreadCount, 2);
});

test("receiveMessage rejects empty text and unknown chats or senders", () => {
  resetChatStore();

  assert.equal(useChatStore.getState().receiveMessage("chat-1", "user-2", "   "), null);
  assert.equal(useChatStore.getState().receiveMessage("chat-1", null, "Hi"), null);
  assert.equal(useChatStore.getState().receiveMessage("missing", "user-2", "Hi"), null);
});

// ---------------------------------------------------------
// Editing, deleting, forwarding, and reactions
// ---------------------------------------------------------

test("editMessage updates your own message and sets the edited flag", () => {
  resetChatStore();

  const updated = useChatStore
    .getState()
    .editMessage("msg-2", "  Updated layout text  ", "user-1");

  assert.equal(updated.text, "Updated layout text");
  assert.equal(updated.edited, true);
  assert.equal(getMessage("msg-2").text, "Updated layout text");
});

test("editMessage rejects other people's messages, empty text, and missing ids", () => {
  resetChatStore();

  assert.equal(
    useChatStore.getState().editMessage("msg-1", "Hijacked", "user-1"),
    null
  );
  assert.equal(
    useChatStore.getState().editMessage("msg-2", "   ", "user-1"),
    null
  );
  assert.equal(
    useChatStore.getState().editMessage("missing", "Text", "user-1"),
    null
  );
});

test("deleteMessage removes your own message and refreshes the chat preview", () => {
  resetChatStore();

  // Make msg-2 the newest message so the preview must move to msg-8.
  useChatStore.setState((state) => ({
    messages: state.messages.map((message) =>
      message.id === "msg-2"
        ? { ...message, createdAt: new Date(Date.now() + 1000).toISOString() }
        : message
    ),
    chats: state.chats.map((chat) =>
      chat.id === "chat-1"
        ? {
            ...chat,
            lastMessage: "Updated layout text",
            lastMessageSenderId: "user-1",
            lastMessageType: "text",
          }
        : chat
    ),
  }));

  const result = useChatStore.getState().deleteMessage("msg-2", "user-1");

  assert.equal(result, true);
  assert.equal(getMessage("msg-2"), undefined);
  assert.equal(getChat("chat-1").lastMessage, "The new layout looks great!");
  assert.equal(getChat("chat-1").lastMessageSenderId, "user-2");
});

test("deleteMessage rejects other people's messages and missing ids", () => {
  resetChatStore();

  assert.equal(useChatStore.getState().deleteMessage("msg-1", "user-1"), false);
  assert.equal(useChatStore.getState().deleteMessage("missing", "user-1"), false);
});

test("deleteMessage clears reply and edit state for the deleted message", () => {
  resetChatStore();

  useChatStore.setState({
    replyingToMessageId: "msg-2",
    editingMessageId: "msg-2",
  });

  useChatStore.getState().deleteMessage("msg-2", "user-1");

  assert.equal(useChatStore.getState().replyingToMessageId, null);
  assert.equal(useChatStore.getState().editingMessageId, null);
});

test("forwardMessage copies a message into another chat with a preview", () => {
  resetChatStore();

  const forwarded = useChatStore
    .getState()
    .forwardMessage("msg-1", "chat-2", "user-1");

  assert.equal(forwarded.chatId, "chat-2");
  assert.equal(forwarded.senderId, "user-1");
  assert.equal(forwarded.text, getMessage("msg-1").text);
  assert.equal(forwarded.forwarded, true);
  assert.equal(getMessage(forwarded.id).forwarded, true);
  assert.equal(getChat("chat-2").lastMessage, forwarded.text);
  assert.equal(getChat("chat-2").lastMessageSenderId, "user-1");
});

test("forwardMessage keeps the media type and attachment", () => {
  resetChatStore();

  const source = getMessage("msg-26");
  const forwarded = useChatStore
    .getState()
    .forwardMessage("msg-26", "chat-1", "user-1");

  assert.equal(forwarded.type, "image");
  assert.equal(forwarded.attachment, source.attachment);
});

test("forwardMessage rejects missing messages, targets, or senders", () => {
  resetChatStore();

  assert.equal(
    useChatStore.getState().forwardMessage("missing", "chat-2", "user-1"),
    null
  );
  assert.equal(
    useChatStore.getState().forwardMessage("msg-1", "missing", "user-1"),
    null
  );
  assert.equal(
    useChatStore.getState().forwardMessage("msg-1", "chat-2", null),
    null
  );
});

test("toggleReaction adds, changes, and removes one reaction per user", () => {
  resetChatStore();

  // Add a reaction.
  useChatStore.getState().toggleReaction("msg-2", "👍", "user-1");
  assert.deepEqual(getMessage("msg-2").reactions, [
    { emoji: "👍", userIds: ["user-1"] },
  ]);

  // Choosing another emoji replaces the user's previous reaction.
  useChatStore.getState().toggleReaction("msg-2", "❤️", "user-1");
  assert.deepEqual(getMessage("msg-2").reactions, [
    { emoji: "❤️", userIds: ["user-1"] },
  ]);

  // A second user joins the same reaction.
  useChatStore.getState().toggleReaction("msg-2", "❤️", "user-2");
  assert.deepEqual(getMessage("msg-2").reactions, [
    { emoji: "❤️", userIds: ["user-1", "user-2"] },
  ]);

  // Removing one user keeps the reaction for the other user.
  useChatStore.getState().toggleReaction("msg-2", "❤️", "user-1");
  assert.deepEqual(getMessage("msg-2").reactions, [
    { emoji: "❤️", userIds: ["user-2"] },
  ]);

  // Removing the last user drops the reaction entirely.
  useChatStore.getState().toggleReaction("msg-2", "❤️", "user-2");
  assert.deepEqual(getMessage("msg-2").reactions, []);
});

test("toggleReaction ignores missing values", () => {
  resetChatStore();

  useChatStore.getState().toggleReaction(null, "👍", "user-1");
  useChatStore.getState().toggleReaction("msg-2", "", "user-1");
  useChatStore.getState().toggleReaction("msg-2", "👍", null);

  assert.deepEqual(getMessage("msg-2").reactions, []);
});

test("setTyping and clearTyping manage the typing map", () => {
  resetChatStore();

  useChatStore.getState().setTyping("chat-1", "user-2");
  assert.equal(useChatStore.getState().typingByChatId["chat-1"], "user-2");

  useChatStore.getState().clearTyping("chat-1");
  assert.equal(useChatStore.getState().typingByChatId["chat-1"], undefined);
});

// ---------------------------------------------------------
// Sending messages (kept last because it schedules a demo reply)
// ---------------------------------------------------------

test("sendMessage validates input, trims text, updates previews, and schedules a reply", () => {
  resetChatStore();

  assert.equal(useChatStore.getState().sendMessage("chat-1", "   ", "user-1"), null);
  assert.equal(useChatStore.getState().sendMessage("missing", "Hi", "user-1"), null);
  assert.equal(useChatStore.getState().sendMessage("chat-1", "Hi", null), null);

  const before = useChatStore.getState().messages.length;

  useChatStore.setState({ replyingToMessageId: "msg-1" });

  const message = useChatStore
    .getState()
    .sendMessage("chat-1", "  Sent from a test  ", "user-1", "msg-1");

  assert.equal(message.text, "Sent from a test");
  assert.equal(message.senderId, "user-1");
  assert.equal(message.status, "sent");
  assert.equal(message.replyToId, "msg-1");
  assert.equal(message.type, "text");
  assert.equal(useChatStore.getState().messages.length, before + 1);
  assert.equal(useChatStore.getState().replyingToMessageId, null);
  assert.equal(getChat("chat-1").lastMessage, "Sent from a test");
  assert.equal(getChat("chat-1").lastMessageSenderId, "user-1");

  // An attachment-only message is allowed and picks the media type.
  const attachment = {
    name: "photo.png",
    size: "1 KB",
    bytes: 1024,
    mimeType: "image/png",
    url: "blob:test-photo",
  };

  const mediaMessage = useChatStore
    .getState()
    .sendMessage("chat-1", "   ", "user-1", "missing-message", attachment);

  assert.equal(mediaMessage.type, "image");
  assert.equal(mediaMessage.attachment, attachment);
  assert.equal(mediaMessage.replyToId, null);
});
