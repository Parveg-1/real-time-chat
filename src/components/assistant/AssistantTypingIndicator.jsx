import AssistantAvatar from "./AssistantAvatar";
import { ASSISTANT } from "../../data/assistant.js";

// Three bouncing dots shown while the mock assistant reply is pending.
function AssistantTypingIndicator() {
  return (
    <div className="flex items-start gap-2">
      <AssistantAvatar size="sm" />

      <div className="rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm dark:bg-slate-800">
        <span className="sr-only">{ASSISTANT.name} is typing</span>

        <span className="flex items-center gap-1" aria-hidden="true">
          {[0, 150, 300].map((delay) => (
            <span
              key={delay}
              className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 dark:bg-slate-500"
              style={{ animationDelay: `${delay}ms` }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}

export default AssistantTypingIndicator;
