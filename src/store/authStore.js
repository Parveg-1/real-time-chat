import { create } from "zustand";
import { persist } from "zustand/middleware";

import { currentUser } from "../data/users.js";

// Builds the signed-in demo user for an email-verified session.
// We keep the existing demo profile so the rest of the app (chats, statuses,
// profile) continues to work with the same user id.
function buildVerifiedUser(email) {
  const normalizedEmail = email.trim().toLowerCase();
  const localPart = normalizedEmail.split("@")[0] || "user";
  const displayName = localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

  return {
    ...currentUser,
    email: normalizedEmail,
    emailVerified: true,
    name: currentUser.name || displayName || "PulseChat User",
  };
}

// Auth store holds the demo email-verification session.
// persist() saves it in localStorage so a page refresh keeps the user signed in.
export const useAuthStore = create(
  persist(
    (set) => ({
      // State
      user: null,
      isAuthenticated: false,

      // Action: mark the email as verified and sign the demo user in.
      loginWithEmail: (email) => {
        const user = buildVerifiedUser(email);
        set({ user, isAuthenticated: true });
        return { success: true, user };
      },

      // Action: sign out and forget the verified session.
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      // Action: update the signed-in user's profile details.
      updateProfile: (changes) => {
        set((state) => ({
          // Spread the old user and apply the new values.
          user: state.user ? { ...state.user, ...changes } : null,
        }));
      },
    }),
    {
      // The key used inside localStorage.
      name: "pulsechat-auth",

      // Only save the fields we need for session persistence.
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
