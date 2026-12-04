import test from "node:test";
import assert from "node:assert/strict";

import {
  MAX_STATUS_IMAGE_BYTES,
  MAX_STATUS_VIDEO_BYTES,
  STATUS_TTL_MS,
  formatStatusTime,
  formatVideoDuration,
  getStatusPreviewText,
  groupStatusesByUser,
  hasUnseenStatuses,
  isStatusActive,
  splitStatusGroups,
  validateStatusFile,
  validateStatusVideoDuration,
} from "../src/utils/statusUtils.js";

const users = [
  { id: "user-1", name: "Current User" },
  { id: "user-2", name: "Contact One" },
  { id: "user-3", name: "Contact Two" },
];

function makeStatus(overrides = {}) {
  return {
    id: `status-${Math.random().toString(36).slice(2)}`,
    userId: "user-2",
    type: "text",
    content: "Hello",
    createdAt: new Date().toISOString(),
    views: [],
    ...overrides,
  };
}

test("isStatusActive enforces the 24-hour lifetime", () => {
  const now = Date.now();

  assert.equal(
    isStatusActive(makeStatus({ createdAt: new Date(now - 1000).toISOString() }), now),
    true
  );
  assert.equal(
    isStatusActive(
      makeStatus({ createdAt: new Date(now - STATUS_TTL_MS + 1000).toISOString() }),
      now
    ),
    true
  );
  assert.equal(
    isStatusActive(
      makeStatus({ createdAt: new Date(now - STATUS_TTL_MS).toISOString() }),
      now
    ),
    false
  );
  assert.equal(isStatusActive({ createdAt: "not-a-date" }, now), false);
});

test("groupStatusesByUser sorts each group oldest first", () => {
  const older = makeStatus({
    id: "older",
    createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
  });
  const newer = makeStatus({
    id: "newer",
    createdAt: new Date(Date.now() - 60 * 1000).toISOString(),
  });
  const other = makeStatus({ id: "other", userId: "user-3" });

  const groups = groupStatusesByUser([newer, other, older], users);

  assert.equal(groups.length, 2);
  assert.equal(groups[0].user.id, "user-2");
  assert.deepEqual(
    groups[0].statuses.map((status) => status.id),
    ["older", "newer"]
  );
});

test("splitStatusGroups separates unseen and viewed contacts", () => {
  const unseen = makeStatus({ id: "unseen", userId: "user-2" });
  const viewed = makeStatus({
    id: "viewed",
    userId: "user-3",
    views: [{ userId: "user-1", viewedAt: new Date().toISOString() }],
  });
  const own = makeStatus({ id: "own", userId: "user-1" });

  const groups = groupStatusesByUser([unseen, viewed, own], users);
  const split = splitStatusGroups(groups, "user-1");

  assert.deepEqual(split.recent.map((group) => group.user.id), ["user-2"]);
  assert.deepEqual(split.viewed.map((group) => group.user.id), ["user-3"]);
  assert.equal(hasUnseenStatuses([unseen], "user-1"), true);
  assert.equal(hasUnseenStatuses([viewed], "user-1"), false);
  assert.equal(hasUnseenStatuses([own], "user-1"), false);
});

test("validateStatusFile checks file type and size", () => {
  assert.equal(
    validateStatusFile({ type: "image/png", size: 1024 }, "image").valid,
    true
  );
  assert.equal(
    validateStatusFile({ type: "text/plain", size: 1024 }, "image").valid,
    false
  );
  assert.equal(
    validateStatusFile(
      { type: "image/png", size: MAX_STATUS_IMAGE_BYTES + 1 },
      "image"
    ).valid,
    false
  );
  assert.equal(
    validateStatusFile({ type: "video/mp4", size: 1024 }, "video").valid,
    true
  );
  assert.equal(
    validateStatusFile({ type: "image/png", size: 1024 }, "video").valid,
    false
  );
  assert.equal(
    validateStatusFile(
      { type: "video/mp4", size: MAX_STATUS_VIDEO_BYTES + 1 },
      "video"
    ).valid,
    false
  );
  assert.equal(validateStatusFile(null, "image").valid, false);
});

test("validateStatusVideoDuration enforces the duration limit", () => {
  assert.equal(validateStatusVideoDuration(8).valid, true);
  assert.equal(validateStatusVideoDuration(31).valid, false);
  assert.equal(validateStatusVideoDuration(0).valid, false);
  assert.equal(validateStatusVideoDuration(NaN).valid, false);
});

test("status labels and durations are human readable", () => {
  assert.equal(getStatusPreviewText(makeStatus({ content: "Hello" })), "Hello");
  assert.equal(
    getStatusPreviewText(makeStatus({ type: "image", caption: "" })),
    "Photo status"
  );
  assert.equal(
    getStatusPreviewText(makeStatus({ type: "video", caption: "Clip" })),
    "Clip"
  );
  assert.equal(formatVideoDuration(75), "1:15");
  assert.equal(formatVideoDuration(5), "0:05");
  assert.match(
    formatStatusTime(new Date(Date.now() - 5 * 60 * 1000).toISOString()),
    /^5m ago$/
  );
  assert.match(
    formatStatusTime(new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()),
    /^2h ago$/
  );
});
