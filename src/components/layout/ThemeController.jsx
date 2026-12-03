import { useEffect } from "react";

import { useSettingsStore } from "../../store/settingsStore";
import { applyTheme } from "../../utils/themeUtils";

// ThemeController has no visible UI.
// It keeps the page theme in sync with the settings store and,
// when the "system" theme is selected, with the device setting.
function ThemeController() {
  const theme = useSettingsStore((state) => state.theme);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    function syncTheme() {
      applyTheme(theme, mediaQuery.matches);
    }

    syncTheme();

    // The "system" theme needs a listener so it updates when the OS changes.
    if (theme !== "system") return undefined;

    mediaQuery.addEventListener("change", syncTheme);

    return () => mediaQuery.removeEventListener("change", syncTheme);
  }, [theme]);

  return null;
}

export default ThemeController;
