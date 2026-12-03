import { Download } from "lucide-react";

import Modal from "../common/Modal";

// A larger view of an image that was shared in a conversation.
function MediaViewerModal({ message, onClose }) {
  const attachment = message?.attachment;

  if (!attachment) return null;

  return (
    <Modal isOpen onClose={onClose} title={attachment.name} size="xl">
      <div className="rounded-xl bg-slate-950/5 p-2 dark:bg-black/30">
        <img
          src={attachment.url}
          alt={attachment.name}
          className="mx-auto max-h-[65vh] w-auto max-w-full rounded-lg object-contain"
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {attachment.size}
        </p>

        <a
          href={attachment.url}
          download={attachment.name}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          <Download size={15} />
          Download
        </a>
      </div>
    </Modal>
  );
}

export default MediaViewerModal;
