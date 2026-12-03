import { formatDateLabel } from "../../utils/chatUtils";

// A date heading between groups of messages.
function DateSeparator({ date }) {
  return (
    <div className="my-4 flex items-center gap-3">
      <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />

      <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-500 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
        {formatDateLabel(date)}
      </span>

      <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
    </div>
  );
}

export default DateSeparator;
