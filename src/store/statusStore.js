import { create } from "zustand";

import { CURRENT_USER_ID, users } from "../data/users.js";
import { mockStatuses } from "../data/statuses.js";
import {
  getStatusViews,
  hasStatusBeenViewed,
  isStatusActive,
  releaseStatusMedia,
  sortStatusesNewestFirst,
  sortStatusesOldestFirst,
} from "../utils/statusUtils.js";

// Convert mock data into the current status shape. This also keeps the
// store compatible with the old single "viewed" boolean.
function normalizeStatus(status) {
  const { viewed, ...rest } = status;
  const views = Array.isArray(status.views)
    ? status.views
    : viewed
      ? [{ userId: CURRENT_USER_ID, viewedAt: status.createdAt }]
      : [];

  return { ...rest, views };
}

// Work with valid, unexpired statuses only.
function buildInitialStatuses() {
  return mockStatuses
    .map(normalizeStatus)
    .filter(
      (status) =>
        isStatusActive(status) &&
        users.some((user) => user.id === status.userId)
    );
}

// Zustand store for managing mock Status updates.
export const useStatusStore = create((set, get) => ({
  statuses: buildInitialStatuses(),

  // Add a new status for the signed-in user.
  addStatus: (details) => {
    if (!details || typeof details !== "object") return null;

    const type = details.type || "text";

    if (!["text", "image", "video"].includes(type)) return null;

    const newStatus = {
      id: `status-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      userId: CURRENT_USER_ID,
      type,
      createdAt: new Date().toISOString(),
      views: [],
    };

    if (type === "text") {
      const content = String(details.content || "").trim();

      if (!content) return null;

      newStatus.content = content;
      newStatus.background = details.background || "#4f46e5";
      newStatus.textColor = details.textColor || "#ffffff";
    } else {
      if (!details.mediaUrl) return null;

      newStatus.mediaUrl = details.mediaUrl;
      newStatus.mediaName = details.mediaName || "";
      newStatus.caption = String(details.caption || "").trim();

      if (type === "video" && Number.isFinite(details.duration)) {
        newStatus.duration = details.duration;
      }
    }

    // Release media belonging to statuses that have just expired, then add
    // the new item. This keeps the list tidy without a background server.
    const expired = get().statuses.filter((status) => !isStatusActive(status));
    expired.forEach(releaseStatusMedia);

    const activeStatuses = get().statuses.filter((status) =>
      isStatusActive(status)
    );

    set({ statuses: [...activeStatuses, newStatus] });

    return newStatus;
  },

  // Record one view for the current user. Owners and duplicate views are
  // ignored, which keeps view counts accurate.
  markAsViewed: (statusId, viewerId = CURRENT_USER_ID) => {
    let recorded = false;

    set((state) => {
      const status = state.statuses.find((item) => item.id === statusId);

      if (
        !status ||
        !isStatusActive(status) ||
        status.userId === viewerId ||
        !users.some((user) => user.id === viewerId) ||
        hasStatusBeenViewed(status, viewerId)
      ) {
        return state;
      }

      recorded = true;

      return {
        statuses: state.statuses.map((item) =>
          item.id === statusId
            ? {
                ...item,
                views: [
                  ...getStatusViews(item),
                  { userId: viewerId, viewedAt: new Date().toISOString() },
                ],
              }
            : item
        ),
      };
    });

    return recorded;
  },

  // Delete only the signed-in user's own status.
  deleteStatus: (statusId) => {
    const status = get().statuses.find((item) => item.id === statusId);

    if (!status || status.userId !== CURRENT_USER_ID) {
      return false;
    }

    releaseStatusMedia(status);
    set((state) => ({
      statuses: state.statuses.filter((item) => item.id !== statusId),
    }));

    return true;
  },

  // Active statuses, newest first. Used by the dashboard and sidebar.
  getActiveStatuses: () =>
    sortStatusesNewestFirst(
      get().statuses.filter((status) => isStatusActive(status))
    ),

  // A user's statuses in the order they should play in the viewer.
  getStatusesByUser: (userId) =>
    sortStatusesOldestFirst(
      get().statuses.filter(
        (status) => status.userId === userId && isStatusActive(status)
      )
    ),

  // Statuses from other users that the current user has not viewed yet.
  getUnseenStatuses: () =>
    sortStatusesNewestFirst(
      get().statuses.filter(
        (status) =>
          status.userId !== CURRENT_USER_ID &&
          isStatusActive(status) &&
          !hasStatusBeenViewed(status, CURRENT_USER_ID)
      )
    ),

  // Remove expired statuses and release any temporary media URLs.
  removeExpiredStatuses: () => {
    const expired = get().statuses.filter(
      (status) => !isStatusActive(status)
    );

    if (expired.length === 0) return 0;

    expired.forEach(releaseStatusMedia);

    set((state) => ({
      statuses: state.statuses.filter((status) => isStatusActive(status)),
    }));

    return expired.length;
  },
}));
