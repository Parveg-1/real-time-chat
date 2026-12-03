import { lazy, Suspense, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { Check, Send, Smile, X } from "lucide-react";

import AttachmentMenu from "../media/AttachmentMenu";
import AttachmentPreview from "../media/AttachmentPreview";
import { useAuthStore } from "../../store/authStore";
import { useChatStore } from "../../store/chatStore";
import {
  getMessagePreviewText,
  getUserById,
} from "../../utils/chatUtils";
import {
  createAttachment,
  isFileTooLarge,
  MAX_ATTACHMENT_BYTES,
  releaseAttachment,
} from "../../utils/mediaUtils";

// Load the emoji picker only when the user opens it.
// This keeps the first page load smaller.
const EmojiPicker = lazy(() => import("emoji-picker-react"));

// The text input, emoji picker, attachment button, and send button.
function MessageComposer({ chat }) {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [attachment, setAttachment] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  // Refs give us direct access to the textarea and the emoji popover.
  const textareaRef = useRef(null);
  const emojiPickerRef = useRef(null);

  // The staged attachment ref lets cleanup revoke an unsent blob URL.
  const stagedAttachmentRef = useRef(null);
  const dragDepthRef = useRef(0);

  const messages = useChatStore((state) => state.messages);
  const replyingToMessageId = useChatStore(
    (state) => state.replyingToMessageId
  );
  const editingMessageId = useChatStore((state) => state.editingMessageId);

  const sendMessage = useChatStore((state) => state.sendMessage);
  const editMessage = useChatStore((state) => state.editMessage);
  const cancelComposerAction = useChatStore(
    (state) => state.cancelComposerAction
  );

  const currentUserId = useAuthStore((state) => state.user?.id);

  // Find the message being quoted or edited.
  const replyingToMessage =
    messages.find((message) => message.id === replyingToMessageId) ?? null;
  const editingMessage =
    messages.find((message) => message.id === editingMessageId) ?? null;

  const isEditing = Boolean(editingMessage);
  const isReplying = Boolean(replyingToMessage);
  const actionMessage = editingMessage || replyingToMessage;

  // ChatWindow uses a key so the composer starts with the edit text.
  const [text, setText] = useState(editingMessage?.text ?? "");

  const canSend =
    (text.trim().length > 0 || Boolean(attachment)) && Boolean(currentUserId);

  // Grow the textarea as the user types, up to a comfortable maximum height.
  useEffect(() => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 140)}px`;
  }, [text]);

  // Close the emoji picker on an outside click or the Escape key.
  useEffect(() => {
    if (!showEmojiPicker) return;

    function handleMouseDown(event) {
      if (!emojiPickerRef.current?.contains(event.target)) {
        setShowEmojiPicker(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") setShowEmojiPicker(false);
    }

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showEmojiPicker]);

  // Revoke an unsent blob URL if the composer closes or changes chat.
  useEffect(() => {
    return () => {
      if (stagedAttachmentRef.current) {
        releaseAttachment(stagedAttachmentRef.current);
      }
    };
  }, []);

  // Replace the staged file and release the previous temporary URL.
  function setStagedAttachment(nextAttachment) {
    const previous = stagedAttachmentRef.current;

    if (previous && previous !== nextAttachment) releaseAttachment(previous);

    stagedAttachmentRef.current = nextAttachment;
    setAttachment(nextAttachment);
  }

  function handleSelectFile(file) {
    if (!file || isEditing) return;

    if (isFileTooLarge(file)) {
      toast.error(
        `That file is larger than ${MAX_ATTACHMENT_BYTES / (1024 * 1024)} MB.`
      );
      return;
    }

    setStagedAttachment(createAttachment(file));
    textareaRef.current?.focus();
  }

  function handleRemoveAttachment() {
    setStagedAttachment(null);
    textareaRef.current?.focus();
  }

  function handleSend() {
    if (!canSend) return;

    if (editingMessage) {
      editMessage(editingMessage.id, text, currentUserId);
    } else {
      sendMessage(
        chat.id,
        text,
        currentUserId,
        replyingToMessage?.id ?? null,
        attachment
      );
    }

    setText("");
    setShowEmojiPicker(false);

    // The sent message now owns the attachment URL, so it must not be
    // revoked when the composer closes.
    if (attachment) {
      stagedAttachmentRef.current = null;
      setAttachment(null);
    }

    textareaRef.current?.focus();
  }

  function handleCancelAction() {
    cancelComposerAction();

    // The edit text is discarded when the action closes.
    if (editingMessage) setText("");

    textareaRef.current?.focus();
  }

  function handleKeyDown(event) {
    if (
      event.key === "Escape" &&
      !showEmojiPicker &&
      (isEditing || isReplying)
    ) {
      event.preventDefault();
      handleCancelAction();
      return;
    }

    // Enter sends or saves. Shift + Enter adds a new line.
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  }

  function handleEmojiClick(emojiData) {
    setText((current) => current + emojiData.emoji);
    textareaRef.current?.focus();
  }

  // Drag and drop support. A depth counter stops the overlay from
  // flickering when the pointer moves between child elements.
  function handleDragEnter(event) {
    if (isEditing || !event.dataTransfer?.types?.includes("Files")) return;

    event.preventDefault();
    dragDepthRef.current += 1;
    setIsDragging(true);
  }

  function handleDragOver(event) {
    if (isEditing) return;
    event.preventDefault();
  }

  function handleDragLeave(event) {
    if (isEditing) return;

    event.preventDefault();
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);

    if (dragDepthRef.current === 0) setIsDragging(false);
  }

  function handleDrop(event) {
    if (isEditing) return;

    event.preventDefault();
    dragDepthRef.current = 0;
    setIsDragging(false);

    const files = event.dataTransfer?.files;

    if (!files || files.length === 0) return;
    if (files.length > 1) {
      toast("Only one attachment can be sent at a time.");
    }

    handleSelectFile(files[0]);
  }

  const placeholder = isEditing
    ? "Edit your message…"
    : attachment
      ? "Add a caption…"
      : isReplying
        ? "Write a reply…"
        : "Write a message…";

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className="relative shrink-0 border-t border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
    >
      {/* Shown while a file is dragged over the composer. */}
      {isDragging && (
        <div className="pointer-events-none absolute inset-2 z-40 grid place-items-center rounded-xl border-2 border-dashed border-indigo-400 bg-white/90 text-sm font-semibold text-indigo-600 dark:bg-slate-900/90 dark:text-indigo-300">
          Drop a file to attach it
        </div>
      )}

      {/* Emoji popover sits above the composer. */}
      {showEmojiPicker && (
        <div
          ref={emojiPickerRef}
          className="absolute bottom-full left-0 z-30 mb-2 w-[min(320px,calc(100vw-1.5rem))] overflow-hidden rounded-xl shadow-xl sm:left-auto sm:right-3"
        >
          <button
            type="button"
            onClick={() => setShowEmojiPicker(false)}
            aria-label="Close emoji picker"
            className="absolute right-2 top-2 z-10 rounded-lg bg-white/90 p-1 text-slate-500 hover:bg-white hover:text-slate-700 dark:bg-slate-800/90 dark:text-slate-300"
          >
            <X size={15} />
          </button>

          <Suspense
            fallback={
              <div className="grid h-48 place-items-center bg-white text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                Loading emojis…
              </div>
            }
          >
            <EmojiPicker
              onEmojiClick={handleEmojiClick}
              width="100%"
              height={360}
              colorScheme="auto"
              lazyLoadEmojis
              searchPlaceholder="Search emoji"
            />
          </Suspense>
        </div>
      )}

      {/* Reply or edit context above the input. */}
      {actionMessage && (
        <div className="mb-2 flex items-start gap-2 rounded-lg border-l-2 border-indigo-500 bg-indigo-50 px-3 py-2 dark:bg-indigo-500/10">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
              {isEditing
                ? "Editing message"
                : `Replying to ${
                    getUserById(replyingToMessage.senderId)?.name ??
                    "Unknown user"
                  }`}
            </p>
            <p className="truncate text-xs text-slate-600 dark:text-slate-300">
              {getMessagePreviewText(actionMessage)}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCancelAction}
            aria-label={isEditing ? "Cancel editing" : "Cancel reply"}
            title={isEditing ? "Cancel editing" : "Cancel reply"}
            className="rounded-md p-1 text-slate-500 transition hover:bg-white hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* File waiting to be sent with the caption below. */}
      {attachment && (
        <AttachmentPreview
          attachment={attachment}
          onRemove={handleRemoveAttachment}
        />
      )}

      <div className="flex items-end gap-2">
        <AttachmentMenu
          onSelect={handleSelectFile}
          disabled={isEditing}
        />

        <div className="flex min-w-0 flex-1 items-end rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800">
          <textarea
            ref={textareaRef}
            rows={1}
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={handleKeyDown}
            maxLength={2000}
            placeholder={placeholder}
            aria-label={isEditing ? "Edit message text" : "Message text"}
            className="max-h-36 min-h-11 flex-1 resize-none bg-transparent px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
          />

          <button
            type="button"
            onClick={() => setShowEmojiPicker((open) => !open)}
            aria-label="Choose an emoji"
            aria-expanded={showEmojiPicker}
            title="Choose an emoji"
            className={`shrink-0 rounded-lg p-2.5 transition ${
              showEmojiPicker
                ? "text-indigo-600 dark:text-indigo-400"
                : "text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
            }`}
          >
            <Smile size={20} />
          </button>
        </div>

        <button
          type="button"
          onClick={handleSend}
          disabled={!canSend}
          title={isEditing ? "Save changes" : "Send message"}
          aria-label={isEditing ? "Save changes" : "Send message"}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:focus:ring-offset-slate-900"
        >
          {isEditing ? <Check size={19} /> : <Send size={19} />}
        </button>
      </div>

      <p className="mt-1 hidden text-[10px] text-slate-400 sm:block dark:text-slate-500">
        {isEditing
          ? "Enter to save · Escape to cancel"
          : attachment
            ? "Enter to send the attachment · Add a caption if you like"
            : isReplying
              ? "Enter to send · Escape to cancel reply"
              : "Enter to send · Shift + Enter for a new line"}
      </p>
    </div>
  );
}

export default MessageComposer;
