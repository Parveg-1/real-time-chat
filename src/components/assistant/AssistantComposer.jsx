import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";

// The assistant message input and send button.
// Enter sends the message and Shift + Enter adds a new line, matching the
// existing chat composer.
function AssistantComposer({ onSend }) {
  const [text, setText] = useState("");
  const textareaRef = useRef(null);

  const canSend = text.trim().length > 0;

  // Grow the textarea as the user types, up to a comfortable height.
  useEffect(() => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 140)}px`;
  }, [text]);

  function handleSend() {
    const trimmed = text.trim();

    if (!trimmed) return;

    onSend(trimmed);
    setText("");
    textareaRef.current?.focus();
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="shrink-0 border-t border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto w-full max-w-3xl">
        <div className="flex items-end gap-2">
          <div className="flex min-w-0 flex-1 items-end rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800">
            <textarea
              ref={textareaRef}
              rows={1}
              value={text}
              onChange={(event) => setText(event.target.value)}
              onKeyDown={handleKeyDown}
              maxLength={2000}
              placeholder="Ask Pulse AI anything…"
              aria-label="Message Pulse AI"
              className="max-h-36 min-h-11 flex-1 resize-none bg-transparent px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
            />
          </div>

          <button
            type="button"
            onClick={handleSend}
            disabled={!canSend}
            title="Send message"
            aria-label="Send message"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:focus:ring-offset-slate-900"
          >
            <Send size={19} />
          </button>
        </div>

        <p className="mt-1 text-[10px] text-slate-400 dark:text-slate-500">
          Enter to send · Shift + Enter for a new line · Pulse AI is a
          frontend demo
        </p>
      </div>
    </div>
  );
}

export default AssistantComposer;
