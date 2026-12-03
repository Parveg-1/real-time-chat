import { create } from "zustand";
import { persist } from "zustand/middleware";

import { currentUser } from "../data/users.js";

// The demo account is the only account that can sign in during the
// frontend-only phase. Registration is still simulated and does not
// create a permanent account yet.
export const DEMO_ACCOUNT = {
  email: "demo@chat.com",
  password: "123456",
};

// create() makes a Zustand store.
// The function receives set, which updates the store.
// persist() saves the store in localStorage so a refresh keeps the user signed in.
export const useAuthStore = create(
  persist(
    (set) => ({
      // State
      user: null,
      isAuthenticated: false,
      error: "",

      // Action: sign in with an email and password.
      login: async (email, password) => {
        // Clear any previous error before trying again.
        set({ error: "" });

        // Simulate a short network request.
        await new Promise((resolve) => setTimeout(resolve, 900));

        const isDemoAccount =
          email === DEMO_ACCOUNT.email && password === DEMO_ACCOUNT.password;

        if (isDemoAccount) {
          // A real API would return the signed-in user here.
          set({ user: currentUser, isAuthenticated: true, error: "" });
          return { success: true };
        }

        const message = "Invalid email or password. Use the demo account below.";
        set({ error: message });
        return { success: false, error: message };
      },

      // Action: sign out and forget the user.
      logout: () => {
        set({ user: null, isAuthenticated: false, error: "" });
      },

      // Action: update the signed-in user's profile details.
      updateProfile: (changes) => {
        set((state) => ({
          // Spread the old user and apply the new values.
          user: state.user ? { ...state.user, ...changes } : null,
        }));
      },

      // Action: remove any login error message.
      clearError: () => set({ error: "" }),
    }),
    {
      // The key used inside localStorage.
      name: "pulsechat-auth",

      // Only save the fields we need.
      // Functions and temporary error messages are not saved.
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
