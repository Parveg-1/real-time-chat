
import { CURRENT_USER_ID } from "./users.js";

// Mock WhatsApp-style status updates.
// These are sample updates for frontend development.
export const mockStatuses = [
  {
    id: "status-1",
    userId: "user-2",
    type: "text",
    content: "Have a wonderful day! 😊",
    background: "#4f46e5",
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    viewed: false,
  },
  {
    id: "status-2",
    userId: "user-3",
    type: "text",
    content: "Keep learning and keep growing 🚀",
    background: "#0891b2",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    viewed: false,
  },
  {
    id: "status-3",
    userId: "user-4",
    type: "text",
    content: "Beautiful evening 🌅",
    background: "#db2777",
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    viewed: true,
  },
  {
    id: "status-4",
    userId: "user-2",
    type: "text",
    content: "Work hard. Stay humble. 💯",
    background: "#16a34a",
    createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    viewed: false,
  },
  {
    id: "status-5",
    userId: CURRENT_USER_ID,
    type: "text",
    content: "Hello everyone! 👋",
    background: "#7c3aed",
    createdAt: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
    viewed: false,
  },
];
