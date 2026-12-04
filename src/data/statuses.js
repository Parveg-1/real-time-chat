import { CURRENT_USER_ID } from "./users.js";
import { minutesAgo } from "../utils/mockTime.js";

// Mock WhatsApp-style status updates.
//
// Each status has:
// - id: unique status id
// - userId: the user who posted it (from users.js)
// - type: "text", "image", or "video"
// - content: text used by text statuses
// - caption: optional caption for image/video statuses
// - background / textColor: text status styling
// - mediaUrl / mediaName / duration: media details
// - createdAt: ISO date string, kept inside the 24-hour window
// - views: people who have viewed the status
export const mockStatuses = [
  {
    id: "status-1",
    userId: "user-2",
    type: "text",
    content: "Have a wonderful day! 😊",
    background: "#4f46e5",
    textColor: "#ffffff",
    createdAt: minutesAgo(12),
    views: [{ userId: "user-3", viewedAt: minutesAgo(8) }],
  },
  {
    id: "status-2",
    userId: "user-2",
    type: "text",
    content: "Coffee first, then everything else ☕",
    background: "#0f766e",
    textColor: "#ffffff",
    createdAt: minutesAgo(35),
    views: [],
  },
  {
    id: "status-3",
    userId: "user-3",
    type: "text",
    content: "Keep learning and keep growing 🚀",
    background: "#0891b2",
    textColor: "#ffffff",
    createdAt: minutesAgo(120),
    views: [{ userId: "user-4", viewedAt: minutesAgo(90) }],
  },
  {
    id: "status-4",
    userId: "user-4",
    type: "text",
    content: "Beautiful evening 🌅",
    background: "#db2777",
    textColor: "#ffffff",
    createdAt: minutesAgo(300),
    views: [
      { userId: CURRENT_USER_ID, viewedAt: minutesAgo(240) },
      { userId: "user-2", viewedAt: minutesAgo(220) },
    ],
  },
  {
    id: "status-5",
    userId: CURRENT_USER_ID,
    type: "text",
    content: "Hello everyone! 👋",
    background: "#7c3aed",
    textColor: "#ffffff",
    createdAt: minutesAgo(20),
    views: [
      { userId: "user-2", viewedAt: minutesAgo(15) },
      { userId: "user-3", viewedAt: minutesAgo(10) },
    ],
  },
  {
    id: "status-6",
    userId: "user-7",
    type: "image",
    mediaUrl: "https://picsum.photos/seed/pulsechat-status/900/1600",
    mediaName: "city-lights.jpg",
    caption: "City lights and a quiet walk home ✨",
    createdAt: minutesAgo(48),
    views: [{ userId: "user-2", viewedAt: minutesAgo(30) }],
  },
  {
    id: "status-7",
    userId: "user-5",
    type: "video",
    mediaUrl:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    mediaName: "garden-clip.mp4",
    caption: "A little colour from the garden 🌸",
    duration: 5,
    createdAt: minutesAgo(190),
    views: [
      { userId: CURRENT_USER_ID, viewedAt: minutesAgo(150) },
      { userId: "user-6", viewedAt: minutesAgo(120) },
    ],
  },
  {
    id: "status-8",
    userId: CURRENT_USER_ID,
    type: "image",
    mediaUrl: "https://picsum.photos/seed/pulsechat-desk/900/1600",
    mediaName: "workspace.jpg",
    caption: "New workspace, same coffee habit.",
    createdAt: minutesAgo(80),
    views: [
      { userId: "user-2", viewedAt: minutesAgo(70) },
      { userId: "user-4", viewedAt: minutesAgo(65) },
      { userId: "user-7", viewedAt: minutesAgo(40) },
    ],
  },
];
