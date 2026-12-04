import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Pause,
  Play,
  Send,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

import Avatar from "../common/Avatar";
import StatusViewersList from "./StatusViewersList";
import { CURRENT_USER_ID } from "../../data/users.js";
import { useAuthStore } from "../../store/authStore";
import { useStatusStore } from "../../store/statusStore";
import {
  MAX_STATUS_VIDEO_SECONDS,
  formatStatusTime,
  getStatusDurationMs,
  getStatusViewCount,
} from "../../utils/statusUtils";

// Advance the active status after its duration. Progress is kept in a ref so
// pausing and resuming continues from the same point.
function useStatusProgress(statusKey, durationMs, paused, onComplete) {
  const [progress, setProgress] = useState({ key: statusKey, value: 0 });
  const progressRef = useRef({ key: statusKey, value: 0 });
  const completeRef = useRef(onComplete);

  useEffect(() => {
    completeRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (paused) return undefined;

    // A new status starts from zero. Doing this inside the timer effect keeps
    // the reset in the same update as the first animation frame.
    if (progressRef.current.key !== statusKey) {
      progressRef.current = { key: statusKey, value: 0 };
    }

    let frameId;
    let lastTime;

    function tick(currentTime) {
      if (lastTime === undefined) lastTime = currentTime;

      const delta = currentTime - lastTime;
      lastTime = currentTime;

      if (!Number.isFinite(durationMs) || durationMs <= 0) {
        completeRef.current();
        return;
      }

      const nextValue = Math.min(
        1,
        progressRef.current.value + delta / durationMs
      );

      progressRef.current = { key: statusKey, value: nextValue };
      setProgress({ key: statusKey, value: nextValue });

      if (nextValue >= 1) {
        completeRef.current();
        return;
      }

      frameId = requestAnimationFrame(tick);
    }

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [statusKey, durationMs, paused]);

  // Ignore the previous status's progress for the first render after a change.
  return progress.key === statusKey ? progress.value : 0;
}

// Full-screen viewer for text, image, and video statuses.
function StatusViewer({
  groups,
  initialGroupIndex = 0,
  initialStatusIndex = 0,
  onClose,
}) {
  const currentUserId =
    useAuthStore((state) => state.user?.id) || CURRENT_USER_ID;
  const markAsViewed = useStatusStore((state) => state.markAsViewed);
  const deleteStatus = useStatusStore((state) => state.deleteStatus);

  const [groupIndex, setGroupIndex] = useState(initialGroupIndex);
  const [statusIndex, setStatusIndex] = useState(initialStatusIndex);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [reply, setReply] = useState("");
  const [showViewers, setShowViewers] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [videoDuration, setVideoDuration] = useState(null);
  const [mediaError, setMediaError] = useState("");

  const videoRef = useRef(null);

  const currentGroup = groups[groupIndex];
  const currentStatuses = currentGroup?.statuses || [];
  const status = currentStatuses[statusIndex];
  const statusId = status?.id;
  const statusUserId = status?.userId;
  const viewerUser = currentGroup?.user;
  const isOwnStatus = status?.userId === currentUserId;

  const videoDurationMs =
    Number.isFinite(videoDuration) && videoDuration > 0
      ? Math.min(videoDuration * 1000, MAX_STATUS_VIDEO_SECONDS * 1000)
      : null;

  const durationMs =
    status?.type === "video" && videoDurationMs
      ? videoDurationMs
      : getStatusDurationMs(status);

  const goNext = useCallback(() => {
    setShowViewers(false);
    setShowDeleteConfirm(false);
    setReply("");
    setVideoDuration(null);
    setMediaError("");

    if (statusIndex < currentStatuses.length - 1) {
      setStatusIndex((index) => index + 1);
    } else if (groupIndex < groups.length - 1) {
      setGroupIndex((index) => index + 1);
      setStatusIndex(0);
    } else {
      onClose();
      return;
    }

    setIsPaused(false);
  }, [
    currentStatuses.length,
    groupIndex,
    groups.length,
    onClose,
    statusIndex,
  ]);

  const goPrevious = useCallback(() => {
    setShowViewers(false);
    setShowDeleteConfirm(false);
    setReply("");
    setVideoDuration(null);
    setMediaError("");

    if (statusIndex > 0) {
      setStatusIndex((index) => index - 1);
    } else if (groupIndex > 0) {
      const previousGroup = groups[groupIndex - 1];
      setGroupIndex((index) => index - 1);
      setStatusIndex(Math.max(0, previousGroup.statuses.length - 1));
    }

    setIsPaused(false);
  }, [groupIndex, groups, statusIndex]);

  const progress = useStatusProgress(
    `${groupIndex}-${statusIndex}-${statusId}`,
    durationMs,
    !status || isPaused || showViewers || showDeleteConfirm,
    goNext
  );

  // Record the view for contact statuses. Media state is reset in the
  // navigation handlers so moving between statuses does not cascade renders.
  useEffect(() => {
    if (statusId && statusUserId !== currentUserId) {
      markAsViewed(statusId, currentUserId);
    }
  }, [statusId, statusUserId, currentUserId, markAsViewed]);

  // Lock background scrolling while the viewer is open.
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Keyboard navigation. Text inputs keep normal typing behaviour.
  useEffect(() => {
    function handleKeyDown(event) {
      const target = event.target;
      const isTyping =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (event.key === "Escape") {
        if (showDeleteConfirm) {
          setShowDeleteConfirm(false);
          setIsPaused(false);
        } else if (showViewers) {
          setShowViewers(false);
          setIsPaused(false);
        } else if (isTyping) {
          target.blur();
        } else {
          onClose();
        }
        return;
      }

      if (isTyping) return;

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrevious();
      } else if (event.key === " " || event.key === "Spacebar") {
        event.preventDefault();
        setIsPaused((paused) => !paused);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrevious, onClose, showDeleteConfirm, showViewers]);

  // Keep an active video in sync with the pause state.
  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    if (isPaused || showViewers || showDeleteConfirm) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Browsers may block unmuted autoplay. The user can press play/mute.
      });
    }
  }, [isPaused, showViewers, showDeleteConfirm, statusId]);

  function handleDelete() {
    if (!status) return;

    if (deleteStatus(status.id)) {
      toast.success("Status deleted.");
      onClose();
    } else {
      toast.error("This status could not be deleted.");
      setShowDeleteConfirm(false);
    }
  }

  function handleReply(event) {
    event.preventDefault();

    const message = reply.trim();
    if (!message) return;

    toast.success(
      `Reply sent to ${viewerUser?.name || "your contact"} in this demo.`
    );
    setReply("");
    setIsPaused(false);
  }

  function handleVideoMetadata(event) {
    const seconds = event.currentTarget.duration;

    if (Number.isFinite(seconds) && seconds > 0) {
      setVideoDuration(seconds);
    }
  }

  if (!currentGroup || !status) return null;

  const isText = status.type === "text";
  const isVideo = status.type === "video";
  const isImage = status.type === "image";
  const canGoPrevious = groupIndex > 0 || statusIndex > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-0 backdrop-blur-sm sm:p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${viewerUser?.name || "User"} status`}
        className="relative flex h-dvh w-full max-w-2xl flex-col overflow-hidden bg-slate-950 text-white shadow-2xl sm:h-[min(92vh,900px)] sm:rounded-2xl"
        style={isText ? { backgroundColor: status.background } : undefined}
      >
        {/* Segmented progress bar */}
        <div className="flex shrink-0 gap-1 px-3 pt-3">
          {currentStatuses.map((item, index) => (
            <div
              key={item.id}
              className="h-1 flex-1 overflow-hidden rounded-full bg-white/30"
            >
              <div
                className="h-full rounded-full bg-white transition-[width] duration-100 ease-linear"
                style={{
                  width:
                    index < statusIndex
                      ? "100%"
                      : index === statusIndex
                        ? `${progress * 100}%`
                        : "0%",
                }}
              />
            </div>
          ))}
        </div>

        {/* Viewer header */}
        <div className="flex shrink-0 items-center gap-3 px-4 py-3">
          <Avatar
            src={viewerUser?.avatar}
            name={viewerUser?.name}
            size="sm"
          />

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">
              {viewerUser?.name || "Unknown user"}
            </p>
            <p className="text-xs text-white/70">
              {formatStatusTime(status.createdAt)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-label={isPaused ? "Resume status" : "Pause status"}
            className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
          >
            {isPaused ? <Play size={17} /> : <Pause size={17} />}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close status viewer"
            className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
          >
            <X size={18} />
          </button>
        </div>

        {/* Status content */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden">
          {isText && (
            <div className="flex h-full w-full items-center justify-center p-8 text-center">
              <p
                className="max-w-lg whitespace-pre-wrap break-words text-3xl font-semibold leading-snug"
                style={{ color: status.textColor || "#ffffff" }}
              >
                {status.content}
              </p>
            </div>
          )}

          {isImage && (
            <img
              src={status.mediaUrl}
              alt={status.caption || "Status"}
              onError={() => setMediaError("This photo could not be loaded.")}
              className="max-h-full max-w-full object-contain"
            />
          )}

          {isVideo && (
            <video
              key={status.id}
              ref={videoRef}
              src={status.mediaUrl}
              muted={isMuted}
              playsInline
              autoPlay
              onLoadedMetadata={handleVideoMetadata}
              onError={() => setMediaError("This video could not be played.")}
              className="max-h-full max-w-full object-contain"
            />
          )}

          {mediaError && !isText && (
            <div className="absolute inset-0 grid place-items-center bg-slate-950/80 px-6 text-center text-sm text-slate-300">
              {mediaError}
            </div>
          )}

          {status.caption && !isText && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-5 pb-4 pt-12">
              <p className="text-center text-sm text-white/95">
                {status.caption}
              </p>
            </div>
          )}

          {/* Previous / next navigation */}
          <button
            type="button"
            onClick={goPrevious}
            disabled={!canGoPrevious}
            aria-label="Previous status"
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/35 p-2 text-white transition hover:bg-black/60 disabled:cursor-not-allowed disabled:opacity-25"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next status"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/35 p-2 text-white transition hover:bg-black/60"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Controls and reply */}
        <div className="shrink-0 bg-black/30 px-4 py-3 backdrop-blur">
          <div className="mb-2 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1">
              {isVideo && (
                <button
                  type="button"
                  onClick={() => setIsMuted((muted) => !muted)}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  className="rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
                </button>
              )}

              {isOwnStatus && (
                <button
                  type="button"
                  onClick={() => {
                    setIsPaused(true);
                    setShowViewers(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full px-2 py-2 text-xs font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  <Eye size={16} />
                  {getStatusViewCount(status)}{" "}
                  {getStatusViewCount(status) === 1 ? "view" : "views"}
                </button>
              )}
            </div>

            <p className="hidden text-[11px] text-white/50 sm:block">
              ← → navigate · Space pause
            </p>

            {isOwnStatus && (
              <button
                type="button"
                onClick={() => {
                  setIsPaused(true);
                  setShowDeleteConfirm(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-full px-2 py-2 text-xs font-medium text-white/70 transition hover:bg-red-500/20 hover:text-red-200"
              >
                <Trash2 size={16} />
                Delete
              </button>
            )}
          </div>

          {isOwnStatus ? (
            <p className="text-center text-xs text-white/55">
              This update is visible to your contacts for 24 hours.
            </p>
          ) : (
            <form onSubmit={handleReply} className="flex items-center gap-2">
              <input
                type="text"
                value={reply}
                onChange={(event) => setReply(event.target.value)}
                onFocus={() => setIsPaused(true)}
                onBlur={() => setIsPaused(false)}
                placeholder={`Reply to ${viewerUser?.name || "status"}…`}
                aria-label={`Reply to ${viewerUser?.name || "status"}`}
                className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white placeholder-white/50 outline-none transition focus:border-white/40 focus:bg-white/15"
              />

              <button
                type="submit"
                disabled={!reply.trim()}
                aria-label="Send reply"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-indigo-500 text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={16} />
              </button>
            </form>
          )}
        </div>

        {/* Viewer list for the signed-in user's status */}
        {showViewers && (
          <div
            className="absolute inset-0 z-20 flex justify-end bg-black/50"
            onClick={() => {
              setShowViewers(false);
              setIsPaused(false);
            }}
          >
            <div
              className="h-full w-full max-w-xs"
              onClick={(event) => event.stopPropagation()}
            >
              <StatusViewersList
                status={status}
                onClose={() => {
                  setShowViewers(false);
                  setIsPaused(false);
                }}
              />
            </div>
          </div>
        )}

        {/* Delete confirmation */}
        {showDeleteConfirm && (
          <div className="absolute inset-0 z-30 grid place-items-center bg-black/70 p-4">
            <div
              role="alertdialog"
              aria-modal="true"
              aria-label="Delete status"
              className="w-full max-w-sm rounded-2xl bg-white p-5 text-slate-900 shadow-xl dark:bg-slate-800 dark:text-white"
            >
              <h3 className="text-base font-bold">Delete this status?</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">
                This update will disappear from your status list immediately.
              </p>

              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowDeleteConfirm(false);
                    setIsPaused(false);
                  }}
                  className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default StatusViewer;
