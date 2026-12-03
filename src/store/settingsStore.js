import { create } from "zustand";
import { persist } from "zustand/middleware";

import { isThemeValue } from "../utils/themeUtils.js";

// Default preferences for the frontend demo.
// These are used on a first visit and whenever the user resets settings.
export const DEFAULT_SETTINGS = {
  theme: "system",
  messageNotifications: true,
  groupNotifications: true,
  showReadReceipts: true,
  showOnlineStatus: true,
};

// The theme choices shown on the settings page.
export const THEME_OPTIONS = [
  {
    id: "light",
    label: "Light",
    description: "Always use the light appearance.",
  },
  {
    id: "dark",
    label: "Dark",
    description: "Always use the dark appearance.",
  },
  {
    id: "system",
    label: "System",
    description: "Follow your device appearance.",
  },
];

// The settings store holds preferences that affect the whole app.
// persist() keeps them in localStorage so they survive a page reload.
export const useSettingsStore = create(
  persist(
    (set) => ({
      // State
      ...DEFAULT_SETTINGS,

      // Action: choose the light, dark, or system theme.
      setTheme: (theme) => {
        if (isThemeValue(theme)) set({ theme });
      },

      // Action: change one preference by name.
      // Example: updateSetting("messageNotifications", false)
      updateSetting: (key, value) => set({ [key]: value }),

      // Action: restore every preference to its default value.
      resetSettings: () => set({ ...DEFAULT_SETTINGS }),
    }),
    {
      // The key used inside localStorage.
      name: "pulsechat-settings",

      // Only save preference values, not the action functions.
      partialize: (state) => ({
        theme: state.theme,
        messageNotifications: state.messageNotifications,
        groupNotifications: state.groupNotifications,
        showReadReceipts: state.showReadReceipts,
        showOnlineStatus: state.showOnlineStatus,
      }),
    }
  )
);
