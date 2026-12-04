import test from "node:test";
import assert from "node:assert/strict";

const { CURRENT_USER_ID, users } = await import("../src/data/users.js");
const { mockStatuses } = await import("../src/data/statuses.js");
const { useStatusStore } = await import("../src/store/statusStore.js");
const { STATUS_TTL_MS } = await import("../src/utils/statusUtils.js");

function cloneStatus(status) {
  return { ...status, views: [...(status.views || [])] };
}

function resetStatuses() {
  useStatusStore.setState({
    statuses: mockStatuses.map(cloneStatus),
  });
}

function makeStatus(overrides = {}) {
  return {
    id: `test-${Math.random().toString(36).slice(2)}`,
    userId: "user-2",
    type: "text",
    content: "Test status",
    createdAt: new Date().toISOString(),
    views: [],
    ...overrides,
  };
}

// ---------------------------------------------------------
// Adding statuses
// ---------------------------------------------------------

test("addStatus creates a text status for the signed-in user", () => {
  resetStatuses();
  const before = useStatusStore.getState().statuses.length;

  const created = useStatusStore.getState().addStatus({
    type: "text",
    content: "  Hello status  ",
    background: "#123456",
    textColor: "#000000",
  });

  assert.ok(created);
  assert.equal(created.userId, CURRENT_USER_ID);
  assert.equal(created.type, "text");
  assert.equal(created.content, "Hello status");
  assert.equal(created.background, "#123456");
  assert.equal(created.textColor, "#000000");
  assert.deepEqual(created.views, []);
  assert.equal(useStatusStore.getState().statuses.length, before + 1);
});

test("addStatus supports image and video statuses", () => {
  resetStatuses();

  const image = useStatusStore.getState().addStatus({
    type: "image",
    mediaUrl: "blob:image-preview",
    mediaName: "photo.jpg",
    caption: "  A caption  ",
  });

  assert.ok(image);
  assert.equal(image.type, "image");
  assert.equal(image.mediaUrl, "blob:image-preview");
  assert.equal(image.caption, "A caption");

  const video = useStatusStore.getState().addStatus({
    type: "video",
    mediaUrl: "blob:video-preview",
    mediaName: "clip.mp4",
    duration: 12.5,
  });

  assert.ok(video);
  assert.equal(video.type, "video");
  assert.equal(video.duration, 12.5);
});

test("addStatus rejects invalid input", () => {
  resetStatuses();
  const before = useStatusStore.getState().statuses.length;

  assert.equal(useStatusStore.getState().addStatus(null), null);
  assert.equal(useStatusStore.getState().addStatus({}), null);
  assert.equal(
    useStatusStore.getState().addStatus({ type: "text", content: "   " }),
    null
  );
  assert.equal(
    useStatusStore.getState().addStatus({ type: "image" }),
    null
  );
  assert.equal(
    useStatusStore.getState().addStatus({ type: "audio", content: "Hi" }),
    null
  );
  assert.equal(useStatusStore.getState().statuses.length, before);
});

// ---------------------------------------------------------
// Views and deletion
// ---------------------------------------------------------

test("markAsViewed records one view and ignores owners and duplicates", () => {
  const contactStatus = makeStatus({ id: "contact-status" });
  const ownStatus = makeStatus({
    id: "own-status",
    userId: CURRENT_USER_ID,
  });

  useStatusStore.setState({
    statuses: [contactStatus, ownStatus],
  });

  assert.equal(
    useStatusStore.getState().markAsViewed("contact-status"),
    true
  );

  const updated = useStatusStore
    .getState()
    .statuses.find((status) => status.id === "contact-status");

  assert.equal(updated.views.length, 1);
  assert.equal(updated.views[0].userId, CURRENT_USER_ID);
  assert.ok(updated.views[0].viewedAt);

  assert.equal(
    useStatusStore.getState().markAsViewed("contact-status"),
    false
  );
  assert.equal(useStatusStore.getState().markAsViewed("own-status"), false);
  assert.equal(
    useStatusStore.getState().markAsViewed("missing-status"),
    false
  );
});

test("deleteStatus removes only the current user's status", () => {
  const contactStatus = makeStatus({ id: "contact-status" });
  const ownStatus = makeStatus({
    id: "own-status",
    userId: CURRENT_USER_ID,
  });

  useStatusStore.setState({
    statuses: [contactStatus, ownStatus],
  });

  assert.equal(useStatusStore.getState().deleteStatus("contact-status"), false);
  assert.equal(useStatusStore.getState().statuses.length, 2);

  assert.equal(useStatusStore.getState().deleteStatus("own-status"), true);
  assert.equal(useStatusStore.getState().statuses.length, 1);
  assert.equal(
    useStatusStore.getState().statuses.some((status) => status.id === "own-status"),
    false
  );
});

// ---------------------------------------------------------
// Selectors and 24-hour expiry
// ---------------------------------------------------------

test("selectors return active, grouped, and unseen statuses", () => {
  const now = Date.now();
  const oldStatus = makeStatus({
    id: "old-status",
    createdAt: new Date(now - 23 * 60 * 60 * 1000).toISOString(),
  });
  const olderStatus = makeStatus({
    id: "older-status",
    createdAt: new Date(now - 22 * 60 * 60 * 1000).toISOString(),
  });
  const unseenStatus = makeStatus({
    id: "unseen-status",
    createdAt: new Date(now - 10 * 60 * 1000).toISOString(),
  });
  const viewedStatus = makeStatus({
    id: "viewed-status",
    createdAt: new Date(now - 20 * 60 * 1000).toISOString(),
    views: [{ userId: CURRENT_USER_ID, viewedAt: new Date().toISOString() }],
  });
  const ownStatus = makeStatus({
    id: "own-status",
    userId: CURRENT_USER_ID,
  });
  const expiredStatus = makeStatus({
    id: "expired-status",
    createdAt: new Date(now - STATUS_TTL_MS - 1000).toISOString(),
  });

  useStatusStore.setState({
    statuses: [
      oldStatus,
      olderStatus,
      unseenStatus,
      viewedStatus,
      ownStatus,
      expiredStatus,
    ],
  });

  const active = useStatusStore.getState().getActiveStatuses();
  assert.equal(active.length, 5);
  assert.equal(active.some((status) => status.id === "expired-status"), false);

  const userTwoStatuses = useStatusStore.getState().getStatusesByUser("user-2");
  assert.deepEqual(
    userTwoStatuses.map((status) => status.id),
    ["old-status", "older-status", "viewed-status", "unseen-status"]
  );

  const unseen = useStatusStore.getState().getUnseenStatuses();
  assert.deepEqual(
    unseen.map((status) => status.id).sort(),
    ["old-status", "older-status", "unseen-status"].sort()
  );
  assert.equal(unseen.some((status) => status.id === "own-status"), false);
  assert.equal(unseen.some((status) => status.id === "viewed-status"), false);
});

test("removeExpiredStatuses prunes anything older than 24 hours", () => {
  const activeStatus = makeStatus({ id: "active-status" });
  const firstExpired = makeStatus({
    id: "expired-one",
    createdAt: new Date(Date.now() - STATUS_TTL_MS - 1).toISOString(),
  });
  const secondExpired = makeStatus({
    id: "expired-two",
    createdAt: new Date(Date.now() - STATUS_TTL_MS - 5000).toISOString(),
  });

  useStatusStore.setState({
    statuses: [activeStatus, firstExpired, secondExpired],
  });

  assert.equal(useStatusStore.getState().removeExpiredStatuses(), 2);
  assert.deepEqual(
    useStatusStore.getState().statuses.map((status) => status.id),
    ["active-status"]
  );
  assert.equal(useStatusStore.getState().removeExpiredStatuses(), 0);
});

test("mock statuses reference real users and remain active", () => {
  resetStatuses();

  const statuses = useStatusStore.getState().statuses;
  assert.ok(statuses.length > 0);

  for (const status of statuses) {
    assert.ok(users.some((user) => user.id === status.userId));
    assert.ok(
      Date.now() - new Date(status.createdAt).getTime() < STATUS_TTL_MS
    );
  }
});
