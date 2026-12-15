import {
  CalendarDays,
  Lightbulb,
  MessageSquareText,
  PenLine,
} from "lucide-react";

import AssistantAvatar from "./AssistantAvatar";
import {
  ASSISTANT,
  ASSISTANT_GREETING,
  SUGGESTED_QUESTIONS,
} from "../../data/assistant.js";

// Map the icon names from the data file to Lucide components.
const suggestionIcons = {
  messages: MessageSquareText,
  pen: PenLine,
  calendar: CalendarDays,
  lightbulb: Lightbulb,
};

// The welcome message and suggested questions shown at the top of a chat.
// Suggestions disappear after the first user message is sent.
function AssistantWelcome({ message, showSuggestions, onSelectSuggestion }) {
  return (
    <div className="flex items-start gap-3">
      <AssistantAvatar size="md" />

      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          {ASSISTANT.name}
        </p>

        <div className="mt-1.5 rounded-2xl rounded-tl-md border border-slate-200 bg-white px-4 py-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
            {ASSISTANT_GREETING}
          </h2>

          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {message.text}
          </p>
        </div>

        {showSuggestions && (
          <div className="mt-4">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
              Suggested questions
            </p>

            <div className="grid gap-2 sm:grid-cols-2">
              {SUGGESTED_QUESTIONS.map((question) => {
                const Icon =
                  suggestionIcons[question.icon] || MessageSquareText;

                return (
                  <button
                    key={question.id}
                    type="button"
                    onClick={() => onSelectSuggestion?.(question.text)}
                    className="group flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3 text-left text-sm font-medium text-slate-700 shadow-sm transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500/50 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-200"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-300 dark:group-hover:bg-indigo-500/20">
                      <Icon size={16} />
                    </span>

                    <span className="min-w-0 flex-1">{question.text}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AssistantWelcome;
