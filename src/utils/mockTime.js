// Small helpers for creating realistic mock timestamps.
// These are used only by the mock data files in src/data/.

// Capture the current time once. Using the same starting point for every
// mock timestamp keeps chats and messages perfectly synchronized.
const MOCK_NOW = Date.now();

// Returns an ISO date string for a number of minutes ago.
export function minutesAgo(minutes) {
  return new Date(MOCK_NOW - minutes * 60 * 1000).toISOString();
}

// Returns an ISO date string for a number of days ago.
// Extra hours and minutes can be added for more precise mock times.
export function daysAgo(days, hours = 0, minutes = 0) {
  return minutesAgo(days * 24 * 60 + hours * 60 + minutes);
}
