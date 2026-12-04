import { formatFileSize } from "./mediaUtils.js";

// Status updates disappear automatically after 24 hours.
export const STATUS_TTL_MS = 24 * 60 * 60 * 1000;

// File limits for the frontend-only status composer.
export const MAX_STATUS_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
export const MAX_STATUS_VIDEO_BYTES = 20 * 1024 * 1024; // 20 MB
export const MAX_STATUS_VIDEO_SECONDS = 30;
export const MAX_STATUS_TEXT_LENGTH = 280;
export const MAX_STATUS_CAPTION_LENGTH = 200;

// How long each status stays on screen when the viewer is not paused.
// Videos use their real duration when the browser has loaded it.
export const TEXT_STATUS_DURATION_MS = 5000;
export const IMAGE_STATUS_DURATION_MS = 6000;
export const DEFAULT_VIDEO_STATUS_DURATION_MS = 15000;

// Backgrounds and text colours offered by the text-status editor.
export const STATUS_BACKGROUNDS = [
  "#4f46e5",
  "#0891b2",
  "#0f766e",
  "#16a34a",
  "#ca8a04",
  "#db2777",
  "#7c3aed",
  "#0f172a",
];

export const STATUS_TEXT_COLORS = [
  "#ffffff",
  "#0f172a",
  "#fef08a",
  "#fecdd3",
];

// Check whether a status is inside its 24-hour lifetime.
export function isStatusActive(status, now = Date.now()) {
  const createdAt = new Date(status?.createdAt).getTime();

  if (!Number.isFinite(createdAt)) return false;

  const age = now - createdAt;

  return age >= 0 && age < STATUS_TTL_MS;
}

// Views are stored as [{ userId, viewedAt }]. Older mock data used a boolean.
export function getStatusViews(status) {
  if (Array.isArray(status?.views)) return status.views;
  return [];
}

export function hasStatusBeenViewed(status, userId) {
  if (!userId) return false;
  return getStatusViews(status).some((view) => view.userId === userId);
}

export function getStatusViewCount(status) {
  return getStatusViews(status).length;
}

export function hasUnseenStatuses(statuses, currentUserId) {
  return statuses.some(
    (status) =>
      status.userId !== currentUserId &&
      !hasStatusBeenViewed(status, currentUserId)
  );
}

// Compact labels used in the dashboard and viewer.
export function formatStatusTime(createdAt) {
  const timestamp = new Date(createdAt).getTime();

  if (!Number.isFinite(timestamp)) return "";

  const minutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60000));

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

// Short label for a video duration, e.g. 75 -> "1:15".
export function formatVideoDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return "";

  const wholeSeconds = Math.round(seconds);
  const minutes = Math.floor(wholeSeconds / 60);
  const remaining = wholeSeconds % 60;

  return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

// The status text or a useful fallback for image/video statuses.
export function getStatusPreviewText(status) {
  if (!status) return "";

  if (status.type === "text") return status.content || "";

  if (status.caption?.trim()) return status.caption.trim();

  return status.type === "image" ? "Photo status" : "Video status";
}

export function getStatusKind(status) {
  if (status?.type === "image") return "Photo";
  if (status?.type === "video") return "Video";
  return "Text";
}

// Pick a sensible viewing time for each type of status.
export function getStatusDurationMs(status) {
  if (status?.type === "video") {
    if (Number.isFinite(status.duration) && status.duration > 0) {
      return Math.min(status.duration * 1000, MAX_STATUS_VIDEO_SECONDS * 1000);
    }

    return DEFAULT_VIDEO_STATUS_DURATION_MS;
  }

  if (status?.type === "image") return IMAGE_STATUS_DURATION_MS;

  const textLength = status?.content?.length || 0;
  return Math.min(
    10000,
    Math.max(TEXT_STATUS_DURATION_MS, 3000 + textLength * 30)
  );
}

export function sortStatusesOldestFirst(statuses) {
  return [...statuses].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );
}

export function sortStatusesNewestFirst(statuses) {
  return [...statuses].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

// Turn a flat status list into groups for the dashboard.
export function groupStatusesByUser(statuses, userList) {
  return userList
    .map((user) => ({
      user,
      statuses: sortStatusesOldestFirst(
        statuses.filter((status) => status.userId === user.id)
      ),
    }))
    .filter((group) => group.statuses.length > 0);
}

// Newest activity first so recent updates appear at the top.
export function sortGroupsByLatest(groups) {
  return [...groups].sort((a, b) => {
    const latestA = a.statuses.at(-1)?.createdAt || 0;
    const latestB = b.statuses.at(-1)?.createdAt || 0;

    return new Date(latestB).getTime() - new Date(latestA).getTime();
  });
}

// Separate contact groups into unseen and viewed sections.
export function splitStatusGroups(groups, currentUserId) {
  const contactGroups = groups.filter(
    (group) => group.user.id !== currentUserId
  );

  return {
    recent: contactGroups.filter((group) =>
      hasUnseenStatuses(group.statuses, currentUserId)
    ),
    viewed: contactGroups.filter(
      (group) => !hasUnseenStatuses(group.statuses, currentUserId)
    ),
  };
}

// Validate an image or video before creating a preview URL.
export function validateStatusFile(file, type) {
  if (!file) {
    return { valid: false, error: "Choose a file to continue." };
  }

  if (type === "image") {
    if (!file.type?.startsWith("image/")) {
      return { valid: false, error: "Choose a valid image file." };
    }

    if (file.size > MAX_STATUS_IMAGE_BYTES) {
      return {
        valid: false,
        error: `Images must be smaller than ${formatFileSize(
          MAX_STATUS_IMAGE_BYTES
        )}.`,
      };
    }
  }

  if (type === "video") {
    if (!file.type?.startsWith("video/")) {
      return { valid: false, error: "Choose a valid video file." };
    }

    if (file.size > MAX_STATUS_VIDEO_BYTES) {
      return {
        valid: false,
        error: `Videos must be smaller than ${formatFileSize(
          MAX_STATUS_VIDEO_BYTES
        )}.`,
      };
    }
  }

  return { valid: true, error: "" };
}

export function validateStatusVideoDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return { valid: false, error: "Could not read the video duration." };
  }

  if (seconds > MAX_STATUS_VIDEO_SECONDS) {
    return {
      valid: false,
      error: `Videos can be up to ${MAX_STATUS_VIDEO_SECONDS} seconds long.`,
    };
  }

  return { valid: true, error: "" };
}

// Release a temporary browser URL that belongs to a removed status.
export function releaseStatusMedia(status) {
  const url = status?.mediaUrl;

  if (!url?.startsWith("blob:")) return;

  if (typeof URL !== "undefined" && typeof URL.revokeObjectURL === "function") {
    URL.revokeObjectURL(url);
  }
}
