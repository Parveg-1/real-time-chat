import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import {
  AlertCircle,
  Check,
  Image as ImageIcon,
  Type,
  Upload,
  Video,
  X,
} from "lucide-react";

import Button from "../common/Button";
import Modal from "../common/Modal";
import { useStatusStore } from "../../store/statusStore";
import { formatFileSize } from "../../utils/mediaUtils";
import {
  MAX_STATUS_CAPTION_LENGTH,
  MAX_STATUS_TEXT_LENGTH,
  MAX_STATUS_VIDEO_SECONDS,
  STATUS_BACKGROUNDS,
  STATUS_TEXT_COLORS,
  formatVideoDuration,
  validateStatusFile,
  validateStatusVideoDuration,
} from "../../utils/statusUtils";

const tabs = [
  { id: "text", label: "Text", icon: Type },
  { id: "image", label: "Photo", icon: ImageIcon },
  { id: "video", label: "Video", icon: Video },
];

// Compose a text, image, or video status. Files are previewed with a local
// browser URL and nothing is uploaded to a server in this frontend demo.
function CreateStatusModal({ onClose }) {
  const addStatus = useStatusStore((state) => state.addStatus);

  const [type, setType] = useState("text");
  const [text, setText] = useState("");
  const [background, setBackground] = useState(STATUS_BACKGROUNDS[0]);
  const [textColor, setTextColor] = useState(STATUS_TEXT_COLORS[0]);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [videoDuration, setVideoDuration] = useState(null);
  const [error, setError] = useState("");

  const inputRef = useRef(null);
  const previewUrlRef = useRef("");
  const publishedRef = useRef(false);

  // Release a staged preview if the composer closes without publishing.
  useEffect(() => {
    return () => {
      if (!publishedRef.current && previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  function clearMedia() {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
    }

    previewUrlRef.current = "";
    setFile(null);
    setPreviewUrl("");
    setVideoDuration(null);
  }

  function selectType(nextType) {
    if (nextType === type) return;

    clearMedia();
    setError("");
    setType(nextType);
  }

  function handleFileChange(event) {
    const selectedFile = event.target.files?.[0];

    // Allow choosing the same file again later.
    event.target.value = "";

    if (!selectedFile) return;

    const validation = validateStatusFile(selectedFile, type);

    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
    }

    const url = URL.createObjectURL(selectedFile);
    previewUrlRef.current = url;

    setFile(selectedFile);
    setPreviewUrl(url);
    setVideoDuration(null);
    setError("");
  }

  function handleVideoMetadata(event) {
    const seconds = event.currentTarget.duration;

    if (!Number.isFinite(seconds) || seconds <= 0) return;

    setVideoDuration(seconds);

    const validation = validateStatusVideoDuration(seconds);
    setError(validation.valid ? "" : validation.error);
  }

  const videoIsValid =
    type !== "video" ||
    (Number.isFinite(videoDuration) &&
      videoDuration <= MAX_STATUS_VIDEO_SECONDS);

  const canPublish =
    (type === "text" && text.trim().length > 0) ||
    (type !== "text" && Boolean(previewUrl) && videoIsValid);

  function handlePublish() {
    if (!canPublish) return;

    const details =
      type === "text"
        ? { type, content: text, background, textColor }
        : {
            type,
            mediaUrl: previewUrl,
            mediaName: file?.name || "",
            caption,
            duration: type === "video" ? videoDuration : undefined,
          };

    const status = addStatus(details);

    if (!status) {
      setError("Could not create this status. Check the content and try again.");
      return;
    }

    // The store now owns the blob URL, so the unmount cleanup must not revoke it.
    publishedRef.current = true;
    previewUrlRef.current = "";

    toast.success("Status published.");
    onClose();
  }

  const footer = (
    <div className="flex items-center justify-between gap-3">
      <p className="hidden text-xs text-slate-500 dark:text-slate-400 sm:block">
        Statuses expire automatically after 24 hours.
      </p>

      <div className="ml-auto flex shrink-0 gap-2">
        <Button variant="secondary" size="sm" onClick={onClose}>
          Cancel
        </Button>
        <Button size="sm" onClick={handlePublish} disabled={!canPublish}>
          Publish
        </Button>
      </div>
    </div>
  );

  return (
    <Modal
      isOpen
      onClose={onClose}
      title="Create status"
      size="lg"
      footer={footer}
    >
      <div className="space-y-4">
        {/* Type picker */}
        <div
          role="tablist"
          aria-label="Status type"
          className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const selected = type === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => selectType(tab.id)}
                className={`inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  selected
                    ? "bg-white text-indigo-700 shadow-sm dark:bg-slate-700 dark:text-indigo-300"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {type === "text" ? (
          <>
            {/* Live text preview */}
            <div
              className="flex min-h-52 items-center justify-center rounded-2xl p-6 text-center"
              style={{ backgroundColor: background, color: textColor }}
            >
              <p className="max-w-md whitespace-pre-wrap break-words text-2xl font-semibold leading-snug">
                {text.trim() || "Your status preview"}
              </p>
            </div>

            <div>
              <label
                htmlFor="status-text"
                className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Status text
              </label>
              <textarea
                id="status-text"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="What is on your mind?"
                rows={3}
                maxLength={MAX_STATUS_TEXT_LENGTH}
                autoFocus
                className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500"
              />
              <p className="mt-1 text-right text-xs text-slate-400">
                {text.length}/{MAX_STATUS_TEXT_LENGTH}
              </p>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                Background
              </p>
              <div className="flex flex-wrap gap-2">
                {STATUS_BACKGROUNDS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setBackground(color)}
                    aria-label={`Use background ${color}`}
                    aria-pressed={background === color}
                    className={`grid h-9 w-9 place-items-center rounded-full transition ${
                      background === color
                        ? "ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-800"
                        : "hover:scale-105"
                    }`}
                    style={{ backgroundColor: color }}
                  >
                    {background === color && (
                      <Check size={16} className="text-white" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                Text colour
              </p>
              <div className="flex gap-2">
                {STATUS_TEXT_COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setTextColor(color)}
                    aria-label={`Use text colour ${color}`}
                    aria-pressed={textColor === color}
                    className={`grid h-8 w-8 place-items-center rounded-full border-2 border-slate-200 transition dark:border-slate-600 ${
                      textColor === color
                        ? "ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-800"
                        : "hover:scale-105"
                    }`}
                    style={{ backgroundColor: color }}
                  >
                    {textColor === color && (
                      <Check
                        size={14}
                        className={color === "#0f172a" ? "text-white" : "text-slate-900"}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            <div>
              <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                {type === "image" ? "Photo" : "Video"}
              </p>

              {previewUrl ? (
                <div className="relative overflow-hidden rounded-2xl bg-slate-950">
                  {type === "image" ? (
                    <img
                      src={previewUrl}
                      alt="Status preview"
                      className="mx-auto max-h-80 w-full object-contain"
                    />
                  ) : (
                    <video
                      src={previewUrl}
                      controls
                      muted
                      playsInline
                      onLoadedMetadata={handleVideoMetadata}
                      onError={() =>
                        setError("This video could not be previewed.")
                      }
                      className="mx-auto max-h-80 w-full object-contain"
                    />
                  )}

                  <button
                    type="button"
                    onClick={clearMedia}
                    aria-label="Remove selected file"
                    className="absolute right-2 top-2 rounded-full bg-black/60 p-2 text-white transition hover:bg-black/80"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-10 text-slate-500 transition hover:border-indigo-400 hover:bg-indigo-50/50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-400 dark:hover:border-indigo-500 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
                >
                  <Upload size={24} />
                  <span className="text-sm font-semibold">
                    Choose {type === "image" ? "a photo" : "a video"}
                  </span>
                  <span className="text-xs">
                    {type === "image"
                      ? "JPG, PNG, GIF · up to 10 MB"
                      : `MP4, WebM, MOV · up to 20 MB and ${MAX_STATUS_VIDEO_SECONDS}s`}
                  </span>
                </button>
              )}

              <input
                ref={inputRef}
                type="file"
                accept={type === "image" ? "image/*" : "video/*"}
                onChange={handleFileChange}
                className="hidden"
                tabIndex={-1}
              />
            </div>

            {file && (
              <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
                <span className="truncate">
                  {file.name} · {formatFileSize(file.size)}
                </span>

                {type === "video" && videoDuration && (
                  <span className="shrink-0">
                    {formatVideoDuration(videoDuration)}
                  </span>
                )}
              </div>
            )}

            <div>
              <label
                htmlFor="status-caption"
                className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Caption <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <textarea
                id="status-caption"
                value={caption}
                onChange={(event) => setCaption(event.target.value)}
                placeholder="Add a caption"
                rows={2}
                maxLength={MAX_STATUS_CAPTION_LENGTH}
                className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500"
              />
            </div>
          </>
        )}

        {error && (
          <p
            role="alert"
            className="flex items-start gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-300"
          >
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            {error}
          </p>
        )}
      </div>
    </Modal>
  );
}

export default CreateStatusModal;
