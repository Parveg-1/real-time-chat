import { useState } from "react";
import toast from "react-hot-toast";
import { LogOut, ShieldCheck, UserMinus, UserPlus } from "lucide-react";

import Avatar from "../common/Avatar";
import Button from "../common/Button";
import Modal from "../common/Modal";
import { users } from "../../data/users.js";
import { useAuthStore } from "../../store/authStore";
import { useChatStore } from "../../store/chatStore";
import { useContactStore } from "../../store/contactStore";
import { getUserById } from "../../utils/chatUtils";

// GroupInfoModal shows group details and lets admins manage members.
// It is opened from the chat header and the details panel, so it works
// on every screen size.
function GroupInfoModal({ isOpen, onClose }) {
  const [confirmLeave, setConfirmLeave] = useState(false);

  const chats = useChatStore((state) => state.chats);
  const activeChatId = useChatStore((state) => state.activeChatId);
  const addGroupMember = useChatStore((state) => state.addGroupMember);
  const removeGroupMember = useChatStore((state) => state.removeGroupMember);
  const leaveGroup = useChatStore((state) => state.leaveGroup);
  const currentUserId = useAuthStore((state) => state.user?.id);
  const contactIds = useContactStore((state) => state.contactIds);

  const chat = chats.find((item) => item.id === activeChatId) ?? null;

  if (!isOpen || !chat || chat.type !== "group") return null;

  const isAdmin = (chat.adminIds ?? []).includes(currentUserId);
  const members = chat.participantIds
    .map((id) => getUserById(id))
    .filter(Boolean);

  // Contacts who are not already in this group.
  const availableContacts = users
    .filter(
      (user) =>
        contactIds.includes(user.id) &&
        !chat.participantIds.includes(user.id)
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  function handleClose() {
    setConfirmLeave(false);
    onClose();
  }

  function handleAdd(user) {
    if (addGroupMember(chat.id, user.id, currentUserId)) {
      toast.success(`${user.name} added to the group.`);
    }
  }

  function handleRemove(user) {
    if (removeGroupMember(chat.id, user.id, currentUserId)) {
      toast.success(`${user.name} removed from the group.`);
    }
  }

  function handleLeave() {
    if (!confirmLeave) {
      setConfirmLeave(true);
      return;
    }

    if (leaveGroup(chat.id, currentUserId)) {
      toast.success(`You left ${chat.name}.`);
    }

    handleClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Group info" size="lg">
      {/* Group summary */}
      <div className="flex flex-col items-center text-center">
        <Avatar src={chat.avatar} name={chat.name} size="xl" />

        <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
          {chat.name}
        </h3>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          {chat.participantIds.length} members
        </p>

        {chat.about && (
          <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">
            {chat.about}
          </p>
        )}

        {isAdmin && (
          <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
            <ShieldCheck size={13} />
            You are an admin
          </p>
        )}
      </div>

      {/* Member list */}
      <section className="mt-5">
        <h4 className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
          Members ({members.length})
        </h4>

        <div className="space-y-1">
          {members.map((member) => {
            const memberIsAdmin = (chat.adminIds ?? []).includes(member.id);
            const isCurrentUser = member.id === currentUserId;

            return (
              <div
                key={member.id}
                className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-slate-50 dark:hover:bg-slate-700/50"
              >
                <Avatar
                  src={member.avatar}
                  name={member.name}
                  size="sm"
                  online={member.online}
                  showStatus
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {member.name}
                    {isCurrentUser && (
                      <span className="ml-1 font-normal text-slate-400">
                        (you)
                      </span>
                    )}
                  </p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    @{member.username}
                  </p>
                </div>

                {memberIsAdmin && (
                  <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                    Admin
                  </span>
                )}

                {isAdmin && !isCurrentUser && (
                  <button
                    type="button"
                    onClick={() => handleRemove(member)}
                    title={`Remove ${member.name} from the group`}
                    aria-label={`Remove ${member.name} from the group`}
                    className="shrink-0 rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                  >
                    <UserMinus size={16} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Admin-only member picker */}
      {isAdmin && (
        <section className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-700">
          <h4 className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            Add people
          </h4>

          {availableContacts.length > 0 ? (
            <div className="space-y-1">
              {availableContacts.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                >
                  <Avatar
                    src={user.avatar}
                    name={user.name}
                    size="sm"
                    online={user.online}
                    showStatus
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      @{user.username}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAdd(user)}
                    title={`Add ${user.name} to the group`}
                    aria-label={`Add ${user.name} to the group`}
                    className="shrink-0 rounded-lg p-1.5 text-slate-500 transition hover:bg-green-50 hover:text-green-600 dark:text-slate-400 dark:hover:bg-green-500/10 dark:hover:text-green-400"
                  >
                    <UserPlus size={17} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="px-2 py-2 text-sm text-slate-500 dark:text-slate-400">
              Everyone in your contacts is already in this group.
            </p>
          )}
        </section>
      )}

      {/* Leaving the group */}
      <section className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-700">
        {confirmLeave ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3 dark:border-red-500/30 dark:bg-red-500/10">
            <p className="text-sm font-semibold text-red-700 dark:text-red-300">
              Leave {chat.name}?
            </p>
            <p className="mt-1 text-xs text-red-600 dark:text-red-400">
              This closes the conversation and removes its messages from your
              list.
            </p>

            <div className="mt-3 flex gap-2">
              <Button
                variant="danger"
                size="sm"
                onClick={handleLeave}
                className="flex-1"
              >
                Yes, leave
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setConfirmLeave(false)}
                className="flex-1"
              >
                Stay
              </Button>
            </div>
          </div>
        ) : (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLeave}
            className="w-full text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-500/10 dark:hover:text-red-300"
          >
            <LogOut size={16} />
            Leave group
          </Button>
        )}
      </section>
    </Modal>
  );
}

export default GroupInfoModal;
