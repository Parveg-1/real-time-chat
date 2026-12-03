import toast from "react-hot-toast";
import { ArrowLeft, Info, Phone, Search, Video } from "lucide-react";

import Avatar from "../common/Avatar";
import { useAuthStore } from "../../store/authStore";
import { useChatStore } from "../../store/chatStore";
import {
  formatLastSeen,
  getOtherParticipant,
  getUserById,
} from "../../utils/chatUtils";

// A small icon button used in the chat header.
function HeaderButton({ label, icon: Icon, onClick, active = false, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      aria-pressed={active ? true : undefined}
      className={`rounded-lg p-2 transition ${className} ${
        active
          ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400"
          : "text-slate-500 hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
      }`}
    >
      <Icon size={19} />
    </button>
  );
}

// ChatHeader shows who the conversation is with and quick actions.
function ChatHeader({ chat, searchOpen, onToggleSearch, onOpenDetails, onBack }) {
  const currentUserId = useAuthStore((state) => state.user?.id);
  const typingUserId = useChatStore((state) => state.typingByChatId[chat.id]);

  // Private chats show the other person's online status.
  const otherUser = getOtherParticipant(chat, currentUserId);
  const isOnline = chat.type === "private" && Boolean(otherUser?.online);

  // The mock reply can briefly show a "typing…" status in the header.
  const typingUser = typingUserId ? getUserById(typingUserId) : null;
  const isTyping = Boolean(typingUser);

  // Groups show the member count instead of an online status.
  const subtitle = typingUser
    ? `${typingUser.name.split(" ")[0]} is typing…`
    : chat.type === "group"
      ? `${chat.participantIds.length} members`
      : isOnline
        ? "Online"
        : formatLastSeen(otherUser?.lastSeen);

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b border-slate-200 bg-white px-3 dark:border-slate-800 dark:bg-slate-900 sm:gap-3 sm:px-4">
      {/* Phones get a back button because the list is on a separate screen. */}
      <button
        type="button"
        onClick={onBack}
        aria-label="Back to conversations"
        title="Back to conversations"
        className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400 md:hidden"
      >
        <ArrowLeft size={20} />
      </button>

      <Avatar
        src={chat.avatar}
        name={chat.name}
        size="md"
        online={otherUser?.online}
        showStatus={chat.type === "private"}
      />

      <div className="min-w-0 flex-1">
        <h2 className="truncate font-semibold text-slate-900 dark:text-white">
          {chat.name}
        </h2>

        <p
          className={`truncate text-xs ${
            isTyping
              ? "font-medium text-indigo-600 dark:text-indigo-400"
              : isOnline
                ? "font-medium text-green-600 dark:text-green-400"
                : "text-slate-500 dark:text-slate-400"
          }`}
        >
          {subtitle}
        </p>
      </div>

      {/* Quick actions: search, calls, and conversation details. */}
      <div className="flex shrink-0 items-center gap-0.5">
        <HeaderButton
          label="Search messages"
          icon={Search}
          active={searchOpen}
          onClick={onToggleSearch}
        />
        <HeaderButton
          label="Voice call"
          icon={Phone}
          onClick={() => toast("Voice calls are not part of this frontend demo.")}
          className="hidden sm:inline-flex"
        />
        <HeaderButton
          label="Video call"
          icon={Video}
          onClick={() => toast("Video calls are not part of this frontend demo.")}
          className="hidden sm:inline-flex"
        />
        <HeaderButton
          label={chat.type === "group" ? "Group info" : "Conversation details"}
          icon={Info}
          onClick={() => {
            if (chat.type === "group") {
              onOpenDetails?.();
            } else {
              toast("Contact details are shown in the details panel on wide screens.");
            }
          }}
        />
      </div>
    </header>
  );
}

export default ChatHeader;
