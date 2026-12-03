import { useState } from "react";
import toast from "react-hot-toast";
import { Check, UsersRound } from "lucide-react";

import Avatar from "../common/Avatar";
import Button from "../common/Button";
import Input from "../common/Input";
import Modal from "../common/Modal";
import { users } from "../../data/users.js";
import { useAuthStore } from "../../store/authStore";
import { useChatStore } from "../../store/chatStore";
import { useContactStore } from "../../store/contactStore";

// Choose a name and some contacts, then create a new group conversation.
function CreateGroupModal({ isOpen, onClose }) {
  const [name, setName] = useState("");
  const [about, setAbout] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);

  const currentUserId = useAuthStore((state) => state.user?.id);
  const contactIds = useContactStore((state) => state.contactIds);
  const createGroup = useChatStore((state) => state.createGroup);

  // Only contacts can be picked when a group is first created.
  const contacts = users
    .filter((user) => contactIds.includes(user.id))
    .sort((a, b) => a.name.localeCompare(b.name));

  const canCreate = name.trim().length > 0 && selectedIds.length > 0;

  function resetForm() {
    setName("");
    setAbout("");
    setSelectedIds([]);
  }

  function handleClose() {
    resetForm();
    onClose();
  }

  function toggleMember(userId) {
    setSelectedIds((current) =>
      current.includes(userId)
        ? current.filter((id) => id !== userId)
        : [...current, userId]
    );
  }

  function handleCreate() {
    if (!canCreate) return;

    const group = createGroup({
      name,
      about,
      participantIds: selectedIds,
      currentUserId,
    });

    if (group) {
      toast.success(`${group.name} created.`);
      handleClose();
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Create group"
      size="lg"
      footer={
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {selectedIds.length} selected · You will be the admin
          </p>

          <div className="flex shrink-0 gap-2">
            <Button variant="secondary" size="sm" onClick={handleClose}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleCreate} disabled={!canCreate}>
              Create group
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        <Input
          label="Group name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Weekend plans"
          maxLength={60}
          autoFocus
        />

        <div>
          <label
            htmlFor="group-about"
            className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            About <span className="font-normal text-gray-400">(optional)</span>
          </label>

          <textarea
            id="group-about"
            value={about}
            onChange={(event) => setAbout(event.target.value)}
            placeholder="What is this group about?"
            rows={2}
            maxLength={200}
            className="w-full resize-none rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
          />
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Add members
          </p>

          {contacts.length === 0 ? (
            <p className="rounded-lg bg-slate-50 px-3 py-4 text-sm text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              Add some contacts before creating a group.
            </p>
          ) : (
            <div className="max-h-64 space-y-1 overflow-y-auto pr-1">
              {contacts.map((user) => {
                const selected = selectedIds.includes(user.id);

                return (
                  <button
                    key={user.id}
                    type="button"
                    onClick={() => toggleMember(user.id)}
                    aria-pressed={selected}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-left transition ${
                      selected
                        ? "border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-500/10"
                        : "border-transparent hover:bg-slate-100 dark:hover:bg-slate-700"
                    }`}
                  >
                    <Avatar
                      src={user.avatar}
                      name={user.name}
                      size="sm"
                      online={user.online}
                      showStatus
                    />

                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {user.name}
                      </span>
                      <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                        @{user.username}
                      </span>
                    </span>

                    <span
                      className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                        selected
                          ? "border-indigo-600 bg-indigo-600 text-white"
                          : "border-slate-300 text-transparent dark:border-slate-600"
                      }`}
                    >
                      <Check size={12} />
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {contacts.length > 0 && selectedIds.length === 0 && (
          <p className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400">
            <UsersRound size={14} />
            Choose at least one person to continue.
          </p>
        )}
      </div>
    </Modal>
  );
}

export default CreateGroupModal;
