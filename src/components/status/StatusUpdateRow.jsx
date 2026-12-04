import { Eye } from "lucide-react";

import Avatar from "../common/Avatar";
import {
  formatStatusTime,
  hasStatusBeenViewed,
} from "../../utils/statusUtils";

// One row in the Recent Updates or Viewed Updates list.
// The ring is green when the group contains something new.
function StatusUpdateRow({ user, statuses, currentUserId, onOpen }) {
  const latestStatus = statuses.at(-1);
  const unseenCount = statuses.filter(
    (status) =>
      status.userId !== currentUserId &&
      !hasStatusBeenViewed(status, currentUserId)
  ).length;
  const hasUnseen = unseenCount > 0;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${user.name}, ${statuses.length} ${
        statuses.length === 1 ? "update" : "updates"
      }${hasUnseen ? `, ${unseenCount} new` : ""}`}
      className="flex w-full items-center gap-3 rounded-2xl p-2.5 text-left transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:hover:bg-slate-800/70"
    >
      <span
        className={`shrink-0 rounded-full p-[3px] ${
          hasUnseen
            ? "bg-gradient-to-tr from-green-500 via-emerald-400 to-lime-400"
            : "bg-slate-300 dark:bg-slate-600"
        }`}
      >
        <span className="block rounded-full bg-white p-[2px] dark:bg-slate-900">
          <Avatar src={user.avatar} name={user.name} size="lg" />
        </span>
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-slate-900 dark:text-white">
          {user.name}
        </span>
        <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">
          {formatStatusTime(latestStatus?.createdAt)}
        </span>
      </span>

      <span className="flex shrink-0 items-center gap-2">
        {hasUnseen && (
          <span className="grid h-5 min-w-5 place-items-center rounded-full bg-green-500 px-1.5 text-[10px] font-bold text-white">
            {unseenCount}
          </span>
        )}

        <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
          {statuses.length} {statuses.length === 1 ? "update" : "updates"}
        </span>

        <Eye size={16} className="text-slate-400 dark:text-slate-500" />
      </span>
    </button>
  );
}

export default StatusUpdateRow;
