import { create } from "zustand";

import { CURRENT_USER_ID, users } from "../data/users.js";

// Start with the contacts that are marked in the mock user data.
// The signed-in user is never included in their own contact list.
const initialContactIds = users
  .filter((user) => user.isContact && user.id !== CURRENT_USER_ID)
  .map((user) => user.id);

// The contact store keeps the mutable contact list separate from the
// read-only mock data. Adding or removing a contact updates this store.
export const useContactStore = create((set, get) => ({
  contactIds: initialContactIds,

  // Action: add a person to the contact list.
  addContact: (userId) => {
    const exists = users.some((user) => user.id === userId);

    if (!exists || userId === CURRENT_USER_ID) return false;
    if (get().contactIds.includes(userId)) return false;

    set((state) => ({
      contactIds: [...state.contactIds, userId],
    }));

    return true;
  },

  // Action: remove a person from the contact list.
  // Existing conversations are kept, because chat history is separate.
  removeContact: (userId) => {
    if (!get().contactIds.includes(userId)) return false;

    set((state) => ({
      contactIds: state.contactIds.filter((id) => id !== userId),
    }));

    return true;
  },
}));
