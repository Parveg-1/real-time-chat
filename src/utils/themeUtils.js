// Helpers for applying the saved appearance preference.
// Keeping them outside a component makes them easy to test and keeps
// React Fast Refresh working in ThemeController.jsx.

const THEMES = ["light", "dark", "system"];

export function getShouldUseDark(theme, systemPrefersDark) {
  return (
    theme === "dark" ||
    (theme === "system" && Boolean(systemPrefersDark))
  );
}

export function applyTheme(theme, systemPrefersDark) {
  const shouldUseDark = getShouldUseDark(theme, systemPrefersDark);

  document.documentElement.classList.toggle("dark", shouldUseDark);
  document.documentElement.style.colorScheme = shouldUseDark
    ? "dark"
    : "light";
}

export function isThemeValue(theme) {
  return THEMES.includes(theme);
}
