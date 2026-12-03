import { useState } from "react";
import toast from "react-hot-toast";
import { Check } from "lucide-react";

import Avatar from "../common/Avatar";
import Button from "../common/Button";
import Modal from "../common/Modal";
import { useAuthStore } from "../../store/authStore";
import { useChatStore } from "../../store/chatStore";
import { getMessagePreviewText, sortChats } from "../../utils/chatUtils";

// Choose another conversation and copy the message into it.
function ForwardMessageModal({ message, isOpen, onClose }) {
  const [selectedChatId, setSelectedChatId] = useState("");

  const chats = useChatStore((state) => state.chats);
  const activeChatId = useChatStore((state) => state.activeChatId);
  const forwardMessage = useChatStore((state) => state.forwardMessage);
  const currentUserId = useAuthStore((state) => state.user?.id);

  // Forwarding to the current conversation would create a duplicate.
  const targets = sortChats(
    chats.filter((chat) => chat.id !== activeChatId)
  );

  const selectedChat = targets.find((chat) => chat.id === selectedChatId);

  function handleClose() {
    setSelectedChatId("");
    onClose();
  }

  function handleForward() {
    if (!message || !selectedChat) return;

    const forwarded = forwardMessage(
      message.id,
      selectedChat.id,
      currentUserId
    );

    if (forwarded) {
      toast.success(`Message forwarded to ${selectedChat.name}.`);
    }

    handleClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Forward message"
      size="md"
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="secondary" size="sm" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={handleForward}
            disabled={!selectedChat}
          >
            Forward
          </Button>
        </div>
      }
    >
      <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-900">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
          Message
        </p>
        <p className="mt-1 line-clamp-2 text-sm text-slate-700 dark:text-slate-200">
          {getMessagePreviewText(message)}
        </p>
      </div>

      <p className="mb-2 mt-4 text-[10px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
        Choose a conversation
      </p>

      <div className="max-h-64 space-y-1 overflow-y-auto">
        {targets.length === 0 ? (
          <p className="rounded-lg bg-slate-50 px-3 py-4 text-center text-sm text-slate-500 dark:bg-slate-900 dark:text-slate-400">
            There are no other conversations to forward to.
          </p>
        ) : (
          targets.map((chat) => {
            const selected = chat.id === selectedChatId;

            return (
              <button
                key={chat.id}
                type="button"
                onClick={() => setSelectedChatId(chat.id)}
                aria-pressed={selected}
                className={`flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-left transition ${
                  selected
                    ? "border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-500/10"
                    : "border-transparent hover:bg-slate-100 dark:hover:bg-slate-700"
                }`}
              >
                <Avatar src={chat.avatar} name={chat.name} size="sm" />

                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {chat.name}
                  </span>
                  <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                    {chat.type === "group" ? "Group" : "Private chat"}
                  </span>
                </span>

                {selected && (
                  <Check
                    size={16}
                    className="shrink-0 text-indigo-600 dark:text-indigo-400"
                  />
                )}
              </button>
            );
          })
        )}
      </div>
    </Modal>
  );
}

export default ForwardMessageModal;
