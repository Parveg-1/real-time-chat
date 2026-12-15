import AssistantAvatar from "./AssistantAvatar";
import { ASSISTANT } from "../../data/assistant.js";
import { formatMessageTime } from "../../utils/chatUtils";

// One user or assistant message bubble.
// The styles match the existing MessageBubble component.
function AssistantMessage({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex items-start gap-2 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && <AssistantAvatar size="sm" />}

      <div
        className={`flex min-w-0 max-w-[85%] flex-col sm:max-w-[75%] ${
          isUser ? "items-end" : "items-start"
        }`}
      >
        <div
          className={`rounded-2xl px-3.5 py-2.5 text-sm shadow-sm ${
            isUser
              ? "rounded-br-md bg-indigo-600 text-white"
              : "rounded-bl-md bg-white text-slate-800 dark:bg-slate-800 dark:text-slate-100"
          }`}
        >
          <p className="whitespace-pre-wrap break-words leading-relaxed">
            {message.text}
          </p>

          <p
            className={`mt-1 text-right text-[10px] ${
              isUser
                ? "text-indigo-200"
                : "text-slate-400 dark:text-slate-500"
            }`}
          >
            {formatMessageTime(message.createdAt)}
          </p>
        </div>

        {!isUser && (
          <span className="mt-1 px-1 text-[10px] font-medium text-slate-400 dark:text-slate-500">
            {ASSISTANT.name}
          </span>
        )}
      </div>
    </div>
  );
}

export default AssistantMessage;
