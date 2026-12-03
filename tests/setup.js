// Shared test helpers.
//
// The browser provides localStorage and document. Node does not, so the
// tests install small fakes before importing the stores that use them.

// A tiny in-memory localStorage that behaves like the browser API.
export function installLocalStorage() {
  const items = new Map();

  globalThis.localStorage = {
    getItem: (key) => (items.has(key) ? items.get(key) : null),
    setItem: (key, value) => items.set(key, String(value)),
    removeItem: (key) => items.delete(key),
    clear: () => items.clear(),
    key: (index) => [...items.keys()][index] ?? null,
    get length() {
      return items.size;
    },
  };

  // Zustand's persist middleware reads window.localStorage by default.
  globalThis.window = { localStorage: globalThis.localStorage };

  return globalThis.localStorage;
}

// A fake document with just enough support for applyTheme().
export function installDocument() {
  const classes = new Set();

  globalThis.document = {
    documentElement: {
      classList: {
        toggle: (name, force) => {
          const shouldAdd = force ?? !classes.has(name);

          if (shouldAdd) classes.add(name);
          else classes.delete(name);

          return shouldAdd;
        },
        contains: (name) => classes.has(name),
      },
      style: {},
    },
  };

  return { classes, document: globalThis.document };
}
