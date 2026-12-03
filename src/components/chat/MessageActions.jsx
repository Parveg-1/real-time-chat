import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import {
  Copy,
  Forward,
  MoreVertical,
  Pencil,
  Reply,
  Trash2,
} from "lucide-react";

import DeleteMessageModal from "./DeleteMessageModal";
import ForwardMessageModal from "./ForwardMessageModal";
import { useAuthStore } from "../../store/authStore";
import { useChatStore } from "../../store/chatStore";
import { getMessagePreviewText } from "../../utils/chatUtils";

// Six common reactions shown at the top of the menu.
const QUICK_REACTIONS = ["👍", "❤️", "😂", "😮", "😢", "🙏"];

// One text row inside the action menu.
function MenuItem({ icon: Icon, label, onClick, danger = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition ${
        danger
          ? "text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
          : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700"
      }`}
    >
      <Icon size={15} />
      {label}
    </button>
  );
}

// The three-dot menu shown beside each message.
function MessageActions({ message, isOwn }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showForward, setShowForward] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const menuRef = useRef(null);

  const currentUserId = useAuthStore((state) => state.user?.id);
  const startReply = useChatStore((state) => state.startReply);
  const startEdit = useChatStore((state) => state.startEdit);
  const toggleReaction = useChatStore((state) => state.toggleReaction);

  const canEdit = isOwn && message.type === "text";

  // Close the menu on an outside click or the Escape key.
  useEffect(() => {
    if (!menuOpen) return;

    function handleMouseDown(event) {
      if (!menuRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  function handleReaction(emoji) {
    toggleReaction(message.id, emoji, currentUserId);
    setMenuOpen(false);
  }

  async function handleCopy() {
    setMenuOpen(false);

    try {
      await navigator.clipboard.writeText(
        message.text || getMessagePreviewText(message)
      );
      toast.success("Message copied.");
    } catch {
      toast.error("Could not copy this message.");
    }
  }

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label="Message actions"
        aria-expanded={menuOpen}
        title="Message actions"
        className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-slate-700 dark:hover:text-slate-200"
      >
        <MoreVertical size={16} />
      </button>

      {menuOpen && (
        <div
          ref={menuRef}
          className={`absolute top-full z-30 mt-1 w-52 rounded-xl border border-slate-200 bg-white p-1 shadow-xl dark:border-slate-700 dark:bg-slate-800 ${
            isOwn ? "right-0" : "left-0"
          }`}
        >
          {/* Quick reactions */}
          <div className="flex items-center justify-between border-b border-slate-100 px-1 pb-2 pt-1 dark:border-slate-700">
            {QUICK_REACTIONS.map((emoji) => {
              const active = message.reactions.some(
                (reaction) =>
                  reaction.emoji === emoji &&
                  reaction.userIds.includes(currentUserId)
              );

              return (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => handleReaction(emoji)}
                  title={
                    active
                      ? "Remove your reaction"
                      : `React with ${emoji}`
                  }
                  aria-label={
                    active
                      ? "Remove your reaction"
                      : `React with ${emoji}`
                  }
                  className={`grid h-7 w-7 place-items-center rounded-lg text-base transition hover:scale-110 ${
                    active
                      ? "bg-indigo-100 dark:bg-indigo-500/20"
                      : "hover:bg-slate-100 dark:hover:bg-slate-700"
                  }`}
                >
                  {emoji}
                </button>
              );
            })}
          </div>

          <div className="pt-1">
            <MenuItem
              icon={Reply}
              label="Reply"
              onClick={() => {
                setMenuOpen(false);
                startReply(message.id);
              }}
            />
            <MenuItem icon={Copy} label="Copy text" onClick={handleCopy} />
            <MenuItem
              icon={Forward}
              label="Forward"
              onClick={() => {
                setMenuOpen(false);
                setShowForward(true);
              }}
            />

            {canEdit && (
              <MenuItem
                icon={Pencil}
                label="Edit"
                onClick={() => {
                  setMenuOpen(false);
                  startEdit(message.id);
                }}
              />
            )}

            {isOwn && (
              <MenuItem
                icon={Trash2}
                label="Delete"
                danger
                onClick={() => {
                  setMenuOpen(false);
                  setShowDelete(true);
                }}
              />
            )}
          </div>
        </div>
      )}

      {showForward && (
        <ForwardMessageModal
          isOpen
          onClose={() => setShowForward(false)}
          message={message}
        />
      )}

      {showDelete && (
        <DeleteMessageModal
          isOpen
          onClose={() => setShowDelete(false)}
          message={message}
        />
      )}
    </div>
  );
}

export default MessageActions;
