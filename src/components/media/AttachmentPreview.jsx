import { FileText, Video, X } from "lucide-react";

// A small preview of the file waiting to be sent.
// Images show a thumbnail, while videos and documents show an icon.
function AttachmentPreview({ attachment, onRemove }) {
  const isImage = attachment.mimeType?.startsWith("image/");
  const isVideo = attachment.mimeType?.startsWith("video/");

  return (
    <div className="mb-2 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-2 dark:border-slate-700 dark:bg-slate-800/60">
      {isImage ? (
        <img
          src={attachment.url}
          alt={attachment.name}
          className="h-14 w-14 shrink-0 rounded-lg object-cover"
        />
      ) : (
        <span
          className={`grid h-14 w-14 shrink-0 place-items-center rounded-lg ${
            isVideo
              ? "bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300"
              : "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300"
          }`}
        >
          {isVideo ? <Video size={22} /> : <FileText size={22} />}
        </span>
      )}

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
          {attachment.name}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {attachment.size} · {isImage ? "Photo" : isVideo ? "Video" : "Document"}
        </p>
      </div>

      <button
        type="button"
        onClick={onRemove}
        title="Remove attachment"
        aria-label="Remove attachment"
        className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 dark:hover:text-red-400"
      >
        <X size={17} />
      </button>
    </div>
  );
}

export default AttachmentPreview;
