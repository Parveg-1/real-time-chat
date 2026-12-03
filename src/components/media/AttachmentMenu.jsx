import { useEffect, useRef, useState } from "react";
import { FileText, Image, Paperclip, Video } from "lucide-react";

import { MEDIA_ACCEPT } from "../../utils/mediaUtils";

// The three kinds of files offered by the attachment menu.
const options = [
  {
    id: "photo",
    label: "Photo",
    description: "PNG, JPG, GIF",
    icon: Image,
    accept: MEDIA_ACCEPT.photo,
  },
  {
    id: "video",
    label: "Video",
    description: "MP4, WebM, MOV",
    icon: Video,
    accept: MEDIA_ACCEPT.video,
  },
  {
    id: "document",
    label: "Document",
    description: "PDF, DOC, sheet, zip",
    icon: FileText,
    accept: MEDIA_ACCEPT.document,
  },
];

// AttachmentMenu adds the paperclip button and a small file picker.
// It keeps its own open state and hidden file input, then passes the
// chosen file to the composer with onSelect(file).
function AttachmentMenu({ onSelect, disabled = false }) {
  const [open, setOpen] = useState(false);

  const menuRef = useRef(null);
  const inputRef = useRef(null);

  // Close the menu on an outside click or the Escape key.
  useEffect(() => {
    if (!open) return;

    function handleMouseDown(event) {
      if (!menuRef.current?.contains(event.target)) setOpen(false);
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function handlePick(option) {
    const input = inputRef.current;

    if (!input) return;

    // Choosing the same file twice should still fire onChange.
    input.value = "";
    input.accept = option.accept;
    input.click();
    setOpen(false);
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    event.target.value = "";

    if (file) onSelect(file);
  }

  return (
    <div ref={menuRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        disabled={disabled}
        title={disabled ? "Finish editing to attach a file" : "Attach a file"}
        aria-label={disabled ? "Finish editing to attach a file" : "Attach a file"}
        aria-expanded={open}
        className={`rounded-xl p-2.5 transition ${
          open
            ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400"
            : "text-slate-500 hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
        } disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <Paperclip size={20} />
      </button>

      {/* The picker opens above the composer so it never covers the text. */}
      {open && (
        <div
          role="menu"
          aria-label="Choose attachment type"
          className="absolute bottom-full left-0 z-30 mb-2 w-60 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-800"
        >
          {options.map((option) => {
            const Icon = option.icon;

            return (
              <button
                key={option.id}
                type="button"
                role="menuitem"
                onClick={() => handlePick(option)}
                className="flex w-full items-center gap-3 px-3 py-2.5 text-left transition hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
                  <Icon size={18} />
                </span>

                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                    {option.label}
                  </span>
                  <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                    {option.description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* One hidden input is reused for every option. */}
      <input
        ref={inputRef}
        type="file"
        onChange={handleFileChange}
        className="hidden"
        tabIndex={-1}
      />
    </div>
  );
}

export default AttachmentMenu;
