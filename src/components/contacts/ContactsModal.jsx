import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Search, Users, X } from "lucide-react";

import ContactRow from "./ContactRow";
import Modal from "../common/Modal";
import { users } from "../../data/users.js";
import { useAuthStore } from "../../store/authStore";
import { useChatStore } from "../../store/chatStore";
import { useContactStore } from "../../store/contactStore";

// A small heading above each group of people.
function ContactSection({ title, count, children }) {
  return (
    <section className="mt-4 first:mt-0">
      <h3 className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
        {title} ({count})
      </h3>
      {children}
    </section>
  );
}

// ContactsModal is used from the sidebar and from the new conversation button.
// It supports searching, adding, removing, and starting a private chat.
function ContactsModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");

  const currentUserId = useAuthStore((state) => state.user?.id);
  const contactIds = useContactStore((state) => state.contactIds);
  const addContact = useContactStore((state) => state.addContact);
  const removeContact = useContactStore((state) => state.removeContact);
  const startChatWithUser = useChatStore((state) => state.startChatWithUser);

  // Everyone except the signed-in user, sorted by name.
  const people = useMemo(
    () =>
      users
        .filter((user) => user.id !== currentUserId)
        .sort((a, b) => a.name.localeCompare(b.name)),
    [currentUserId]
  );

  // Match a person by name, username, or email.
  const visiblePeople = useMemo(() => {
    const search = query.trim().toLowerCase();

    if (!search) return people;

    return people.filter(
      (user) =>
        user.name.toLowerCase().includes(search) ||
        user.username.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search)
    );
  }, [people, query]);

  const contacts = visiblePeople.filter((user) =>
    contactIds.includes(user.id)
  );
  const otherPeople = visiblePeople.filter(
    (user) => !contactIds.includes(user.id)
  );

  function handleClose() {
    setQuery("");
    onClose();
  }

  function handleMessage(user) {
    const wasContact = contactIds.includes(user.id);

    // Messaging someone new also adds them to the contact list.
    if (!wasContact) addContact(user.id);

    const chat = startChatWithUser(user.id, currentUserId);

    if (chat) {
      toast.success(
        wasContact
          ? `Opened chat with ${user.name}.`
          : `Added ${user.name} to contacts and opened a chat.`
      );
    }

    handleClose();
  }

  function handleAdd(user) {
    if (addContact(user.id)) {
      toast.success(`${user.name} added to contacts.`);
    }
  }

  function handleRemove(user) {
    if (removeContact(user.id)) {
      toast.success(`${user.name} removed from contacts.`);
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Contacts"
      size="lg"
    >
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Search for people, manage your contacts, or start a private chat.
      </p>

      {/* Search contacts and other people */}
      <div className="relative mt-4">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name, username, or email"
          aria-label="Search contacts"
          autoFocus
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
        />

        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear contact search"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-200"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Contact groups */}
      <div className="mt-4">
        {visiblePeople.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400">
              <Users size={24} />
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
              No people found
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              No one matches "{query.trim()}".
            </p>
          </div>
        ) : (
          <>
            <ContactSection title="My contacts" count={contacts.length}>
              {contacts.length > 0 ? (
                contacts.map((user) => (
                  <ContactRow
                    key={user.id}
                    user={user}
                    isContact
                    onMessage={handleMessage}
                    onAdd={handleAdd}
                    onRemove={handleRemove}
                  />
                ))
              ) : (
                <p className="px-2 py-2 text-sm text-slate-500 dark:text-slate-400">
                  No contacts match this search.
                </p>
              )}
            </ContactSection>

            {otherPeople.length > 0 && (
              <ContactSection title="Find people" count={otherPeople.length}>
                {otherPeople.map((user) => (
                  <ContactRow
                    key={user.id}
                    user={user}
                    isContact={false}
                    onMessage={handleMessage}
                    onAdd={handleAdd}
                    onRemove={handleRemove}
                  />
                ))}
              </ContactSection>
            )}
          </>
        )}
      </div>
    </Modal>
  );
}

export default ContactsModal;
