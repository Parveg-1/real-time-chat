
import { create } from "zustand";

import { CURRENT_USER_ID, users } from "../data/users.js";
import { mockStatuses } from "../data/statuses.js";

// Keep only valid statuses that have not expired.
// A status expires after 24 hours.
const getActiveStatuses = () => {
  const now = Date.now();
  const expiryTime = 24 * 60 * 60 * 1000;

  return mockStatuses.filter((status) => {
    const age = now - new Date(status.createdAt).getTime();

    return (
      age >= 0 &&
      age < expiryTime &&
      users.some((user) => user.id === status.userId)
    );
  });
};

// Zustand store for managing mock Status updates.
export const useStatusStore = create((set, get) => ({
  statuses: getActiveStatuses(),

  // Add a new status for the signed-in user.
  addStatus: (status) => {
    const newStatus = {
      id: `status-${Date.now()}`,
      userId: CURRENT_USER_ID,
      type: status.type || "text",
      content: status.content,
      background: status.background || "#4f46e5",
      createdAt: new Date().toISOString(),
      viewed: false,
    };

    set((state) => ({
      statuses: [...state.statuses, newStatus],
    }));

    return true;
  },

  // Mark a status as viewed.
  markAsViewed: (statusId) => {
    set((state) => ({
      statuses: state.statuses.map((status) =>
        status.id === statusId
          ? { ...status, viewed: true }
          : status
      ),
    }));
  },

  // Delete only the signed-in user's own status.
  deleteStatus: (statusId) => {
    const status = get().statuses.find(
      (item) => item.id === statusId
    );

    if (!status || status.userId !== CURRENT_USER_ID) {
      return false;
    }

    set((state) => ({
      statuses: state.statuses.filter(
        (item) => item.id !== statusId
      ),
    }));

    return true;
  },

  // Remove expired statuses.
  removeExpiredStatuses: () => {
    const now = Date.now();
    const expiryTime = 24 * 60 * 60 * 1000;

    set((state) => ({
      statuses: state.statuses.filter((status) => {
        const age = now - new Date(status.createdAt).getTime();

        return age >= 0 && age < expiryTime;
      }),
    }));
  },
}));
