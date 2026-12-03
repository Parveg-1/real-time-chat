// Helpers for the media sharing UI.
//
// The frontend-only demo does not upload files to a server. Instead it
// creates a temporary browser URL (blob URL) for the chosen file, so the
// image, video, or document can be previewed and shown in a message until
// the page is reloaded.

// Files larger than this are rejected before a preview is created.
export const MAX_ATTACHMENT_BYTES = 20 * 1024 * 1024; // 20 MB

// Values used by the hidden file inputs in the attachment menu.
export const MEDIA_ACCEPT = {
  photo: "image/*",
  video: "video/*",
  document:
    ".pdf,.doc,.docx,.txt,.rtf,.csv,.xls,.xlsx,.ppt,.pptx,.zip," +
    "application/pdf,application/msword," +
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

// Turn a byte count into a short, readable size such as "2.4 MB".
export function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";

  const units = ["B", "KB", "MB", "GB"];
  const unitIndex = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1
  );
  const value = bytes / 1024 ** unitIndex;

  // Whole numbers for bytes and larger values, one decimal for small ones.
  const rounded = unitIndex === 0 || value >= 10 ? Math.round(value) : value.toFixed(1);

  return `${rounded} ${units[unitIndex]}`;
}

// Check whether a file is too large for the demo attachment limit.
export function isFileTooLarge(file) {
  return file.size > MAX_ATTACHMENT_BYTES;
}

// Build the attachment object stored on a message.
//
// Example:
// {
//   name: "holiday.jpg",
//   size: "1.8 MB",
//   bytes: 1887436,
//   mimeType: "image/jpeg",
//   url: "blob:http://localhost...",
// }
export function createAttachment(file) {
  return {
    name: file.name || "Untitled file",
    size: formatFileSize(file.size),
    bytes: file.size,
    mimeType: file.type || "application/octet-stream",
    url: URL.createObjectURL(file),
  };
}

// Release a temporary blob URL when a staged attachment is removed.
// URLs that came from mock data or the internet are left alone.
export function releaseAttachment(attachment) {
  if (attachment?.url?.startsWith("blob:")) {
    URL.revokeObjectURL(attachment.url);
  }
}
