import toast from "react-hot-toast";

import Button from "../common/Button";
import Modal from "../common/Modal";
import { useAuthStore } from "../../store/authStore";
import { useChatStore } from "../../store/chatStore";
import { getMessagePreviewText } from "../../utils/chatUtils";

// Ask before removing a message. This prevents accidental deletes.
function DeleteMessageModal({ message, isOpen, onClose }) {
  const currentUserId = useAuthStore((state) => state.user?.id);
  const deleteMessage = useChatStore((state) => state.deleteMessage);

  function handleDelete() {
    if (!message) return;

    const deleted = deleteMessage(message.id, currentUserId);

    if (deleted) toast.success("Message deleted.");
    onClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete message?"
      size="sm"
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="secondary" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" size="sm" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      }
    >
      <p className="text-sm text-slate-600 dark:text-slate-300">
        This message will be removed from the conversation.
      </p>

      <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
        {getMessagePreviewText(message)}
      </div>
    </Modal>
  );
}

export default DeleteMessageModal;
