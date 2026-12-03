import { PanelRight, ShieldCheck, UsersRound } from "lucide-react";

import Avatar from "../common/Avatar";
import Button from "../common/Button";
import { useAuthStore } from "../../store/authStore";
import { useChatStore } from "../../store/chatStore";
import {
  formatLastSeen,
  getOtherParticipant,
  getUserById,
} from "../../utils/chatUtils";

// Shown when no conversation has been selected.
function EmptyDetails() {
  return (
    <div className="flex flex-1 items-center justify-center p-6">
      <div className="text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
          <PanelRight size={26} />
        </div>

        <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
          Conversation details
        </p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Select a conversation to see its details here.
        </p>
      </div>
    </div>
  );
}

// The details column on wide screens. Groups can be managed from here;
// the same actions are available in GroupInfoModal on smaller screens.
function ConversationDetails({ onManageGroup }) {
  const chats = useChatStore((state) => state.chats);
  const activeChatId = useChatStore((state) => state.activeChatId);
  const currentUserId = useAuthStore((state) => state.user?.id);

  const chat = chats.find((item) => item.id === activeChatId) ?? null;

  if (!chat) {
    return (
      <div className="flex h-full flex-col">
        <div className="flex h-16 shrink-0 items-center border-b border-slate-200 px-4 dark:border-slate-800">
          <h2 className="font-semibold text-slate-900 dark:text-white">
            Details
          </h2>
        </div>
        <EmptyDetails />
      </div>
    );
  }

  const isGroup = chat.type === "group";
  const otherUser = isGroup ? null : getOtherParticipant(chat, currentUserId);
  const isAdmin =
    isGroup && (chat.adminIds ?? []).includes(currentUserId);

  const members = isGroup
    ? chat.participantIds.map((id) => getUserById(id)).filter(Boolean)
    : [];

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex h-16 shrink-0 items-center border-b border-slate-200 px-4 dark:border-slate-800">
        <h2 className="font-semibold text-slate-900 dark:text-white">
          Details
        </h2>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-4">
        {/* Profile summary */}
        <div className="flex flex-col items-center text-center">
          <Avatar
            src={chat.avatar}
            name={chat.name}
            size="xl"
            online={otherUser?.online}
            showStatus={!isGroup}
          />

          <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
            {chat.name}
          </h3>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isGroup
              ? `Group · ${chat.participantIds.length} members`
              : otherUser?.online
                ? "Online"
                : formatLastSeen(otherUser?.lastSeen)}
          </p>

          {!isGroup && otherUser && (
            <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">
              @{otherUser.username}
            </p>
          )}

          {isAdmin && (
            <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
              <ShieldCheck size={13} />
              Group admin
            </p>
          )}

          {chat.about && (
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              {chat.about}
            </p>
          )}
        </div>

        {/* Group members */}
        {isGroup && (
          <section className="mt-5">
            <div className="mb-1 flex items-center justify-between">
              <h4 className="text-[10px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                Members ({members.length})
              </h4>

              <UsersRound size={14} className="text-slate-400" />
            </div>

            <div className="space-y-1">
              {members.map((member) => {
                const memberIsAdmin = (chat.adminIds ?? []).includes(member.id);
                const isCurrentUser = member.id === currentUserId;

                return (
                  <div
                    key={member.id}
                    className="flex items-center gap-2 rounded-lg px-1.5 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  >
                    <Avatar
                      src={member.avatar}
                      name={member.name}
                      size="sm"
                      online={member.online}
                      showStatus
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">
                        {member.name}
                        {isCurrentUser && (
                          <span className="ml-1 font-normal text-slate-400">
                            (you)
                          </span>
                        )}
                      </p>
                      <p className="truncate text-[10px] text-slate-400 dark:text-slate-500">
                        @{member.username}
                      </p>
                    </div>

                    {memberIsAdmin && (
                      <span className="shrink-0 text-[9px] font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                        Admin
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <Button
              variant="outline"
              size="sm"
              fullWidth
              className="mt-3"
              onClick={onManageGroup}
            >
              <UsersRound size={15} />
              Manage group
            </Button>
          </section>
        )}
      </div>
    </div>
  );
}

export default ConversationDetails;
