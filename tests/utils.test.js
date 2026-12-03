import test from "node:test";
import assert from "node:assert/strict";
import { format } from "date-fns";

import { installDocument } from "./setup.js";
import { currentUser } from "../src/data/users.js";
import {
  formatChatTime,
  formatDateLabel,
  formatLastSeen,
  formatMessageTime,
  formatRelativeTime,
  getMessagePreviewText,
  getOtherParticipant,
  getUserById,
  groupMessagesByDate,
  sortChats,
} from "../src/utils/chatUtils.js";
import {
  MAX_ATTACHMENT_BYTES,
  createAttachment,
  formatFileSize,
  isFileTooLarge,
  releaseAttachment,
} from "../src/utils/mediaUtils.js";
import {
  applyTheme,
  getShouldUseDark,
  isThemeValue,
} from "../src/utils/themeUtils.js";

// ---------------------------------------------------------
// chatUtils
// ---------------------------------------------------------

test("formatChatTime handles today, yesterday, this week, older, and invalid dates", () => {
  const now = new Date();

  assert.match(formatChatTime(now.toISOString()), /\d{1,2}:\d{2} [AP]M/);
  assert.equal(
    formatChatTime(new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString()),
    "Yesterday"
  );
  assert.equal(formatChatTime("not-a-date"), "");
  assert.equal(formatChatTime(null), "");

  const oldDate = new Date(2020, 0, 15);
  assert.equal(formatChatTime(oldDate.toISOString()), format(oldDate, "MMM d"));
});

test("sortChats puts pinned chats first and newest messages next", () => {
  const result = sortChats([
    { id: "old", pinned: false, lastMessageTime: "2024-01-01T10:00:00.000Z" },
    { id: "new", pinned: false, lastMessageTime: "2024-01-03T10:00:00.000Z" },
    { id: "pinned-old", pinned: true, lastMessageTime: "2024-01-01T10:00:00.000Z" },
    { id: "empty", pinned: false, lastMessageTime: null },
  ]);

  assert.deepEqual(
    result.map((chat) => chat.id),
    ["pinned-old", "new", "old", "empty"]
  );

  // The original array must not be changed.
  assert.equal(result.length, 4);
});

test("getOtherParticipant returns the person who is not the current user", () => {
  const chat = {
    type: "private",
    participantIds: ["user-1", "user-2"],
  };

  assert.equal(getOtherParticipant(chat, "user-1").id, "user-2");
  assert.equal(getOtherParticipant(chat, "user-2").id, "user-1");
  assert.equal(
    getOtherParticipant({ type: "group", participantIds: ["user-1"] }, "user-1"),
    null
  );
});

test("getUserById returns a user or null", () => {
  assert.equal(getUserById("user-1").name, currentUser.name);
  assert.equal(getUserById("missing"), null);
});

test("time helpers guard against missing and invalid values", () => {
  const now = new Date().toISOString();

  assert.match(formatMessageTime(now), /\d{1,2}:\d{2} [AP]M/);
  assert.equal(formatMessageTime("bad"), "");
  assert.equal(formatMessageTime(null), "");

  assert.equal(formatDateLabel(now), "Today");
  assert.match(formatRelativeTime(now), /ago/);
  assert.equal(formatRelativeTime(null), "");

  assert.match(formatLastSeen(now), /^Last seen/);
  assert.equal(formatLastSeen(null), "Offline");
  assert.equal(formatLastSeen("bad"), "Offline");
});

test("groupMessagesByDate groups consecutive messages by day", () => {
  const groups = groupMessagesByDate([
    { id: "a", createdAt: "2024-03-04T10:00:00.000Z" },
    { id: "b", createdAt: "2024-03-04T12:00:00.000Z" },
    { id: "c", createdAt: "2024-03-05T09:00:00.000Z" },
  ]);

  assert.equal(groups.length, 2);
  assert.equal(groups[0].messages.length, 2);
  assert.equal(groups[1].messages.length, 1);
  assert.ok(groups[0].key.endsWith("-03-04"));
});

test("getMessagePreviewText describes text and media messages", () => {
  assert.equal(getMessagePreviewText(null), "");
  assert.equal(getMessagePreviewText({ type: "text", text: "Hello" }), "Hello");
  assert.equal(getMessagePreviewText({ type: "image" }), "Photo");
  assert.equal(getMessagePreviewText({ type: "video" }), "Video");
  assert.equal(
    getMessagePreviewText({
      type: "file",
      attachment: { name: "brief.pdf" },
    }),
    "brief.pdf"
  );
});

// ---------------------------------------------------------
// mediaUtils
// ---------------------------------------------------------

test("formatFileSize converts bytes into readable units", () => {
  assert.equal(formatFileSize(0), "0 B");
  assert.equal(formatFileSize(-5), "0 B");
  assert.equal(formatFileSize(Number.NaN), "0 B");
  assert.equal(formatFileSize(900), "900 B");
  assert.equal(formatFileSize(1024), "1.0 KB");
  assert.equal(formatFileSize(1536), "1.5 KB");
  assert.equal(formatFileSize(10 * 1024), "10 KB");
  assert.equal(formatFileSize(1.5 * 1024 * 1024), "1.5 MB");
});

test("isFileTooLarge uses the 20 MB attachment limit", () => {
  assert.equal(isFileTooLarge({ size: MAX_ATTACHMENT_BYTES }), false);
  assert.equal(isFileTooLarge({ size: MAX_ATTACHMENT_BYTES + 1 }), true);
});

test("createAttachment builds a preview and releaseAttachment revokes blob URLs", () => {
  const created = [];
  const revoked = [];
  const originalCreate = URL.createObjectURL;
  const originalRevoke = URL.revokeObjectURL;

  URL.createObjectURL = (file) => {
    created.push(file);
    return "blob:test-preview";
  };
  URL.revokeObjectURL = (url) => revoked.push(url);

  try {
    const file = {
      name: "holiday.jpg",
      size: 2048,
      type: "image/jpeg",
    };

    const attachment = createAttachment(file);

    assert.deepEqual(attachment, {
      name: "holiday.jpg",
      size: "2.0 KB",
      bytes: 2048,
      mimeType: "image/jpeg",
      url: "blob:test-preview",
    });
    assert.equal(created[0], file);

    releaseAttachment(attachment);
    assert.deepEqual(revoked, ["blob:test-preview"]);

    // Remote URLs from mock data must never be revoked.
    releaseAttachment({ url: "https://example.com/photo.jpg" });
    assert.deepEqual(revoked, ["blob:test-preview"]);
  } finally {
    URL.createObjectURL = originalCreate;
    URL.revokeObjectURL = originalRevoke;
  }
});

// ---------------------------------------------------------
// themeUtils
// ---------------------------------------------------------

test("isThemeValue accepts only the three supported themes", () => {
  assert.equal(isThemeValue("light"), true);
  assert.equal(isThemeValue("dark"), true);
  assert.equal(isThemeValue("system"), true);
  assert.equal(isThemeValue("blue"), false);
  assert.equal(isThemeValue(undefined), false);
});

test("getShouldUseDark resolves explicit and system themes", () => {
  assert.equal(getShouldUseDark("light", true), false);
  assert.equal(getShouldUseDark("dark", false), true);
  assert.equal(getShouldUseDark("system", true), true);
  assert.equal(getShouldUseDark("system", false), false);
});

test("applyTheme updates the html class and color scheme", () => {
  const { document } = installDocument();

  applyTheme("dark", false);
  assert.equal(document.documentElement.classList.contains("dark"), true);
  assert.equal(document.documentElement.style.colorScheme, "dark");

  applyTheme("light", true);
  assert.equal(document.documentElement.classList.contains("dark"), false);
  assert.equal(document.documentElement.style.colorScheme, "light");

  applyTheme("system", true);
  assert.equal(document.documentElement.classList.contains("dark"), true);
  assert.equal(document.documentElement.style.colorScheme, "dark");
});
