import {
  Eye,
  Image as ImageIcon,
  Plus,
  Trash2,
  Type,
  Video,
} from "lucide-react";

import Avatar from "../common/Avatar";
import Button from "../common/Button";
import {
  formatStatusTime,
  getStatusKind,
  getStatusPreviewText,
  getStatusViewCount,
  sortStatusesNewestFirst,
} from "../../utils/statusUtils";

const typeIcons = {
  text: Type,
  image: ImageIcon,
  video: Video,
};

// The signed-in user's own status updates, with add, view, and delete actions.
function MyStatusCard({ currentUser, statuses, onAdd, onView, onDelete }) {
  const newestFirst = sortStatusesNewestFirst(statuses);
  const latest = newestFirst[0];
  const totalViews = statuses.reduce(
    (sum, status) => sum + getStatusViewCount(status),
    0
  );

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
        <span
          className={`shrink-0 self-start rounded-full p-[3px] ${
            statuses.length
              ? "bg-gradient-to-tr from-indigo-500 via-violet-500 to-fuchsia-500"
              : "bg-slate-200 dark:bg-slate-700"
          }`}
        >
          <span className="block rounded-full bg-white p-[2px] dark:bg-slate-900">
            <Avatar
              src={currentUser?.avatar}
              name={currentUser?.name}
              size="lg"
            />
          </span>
        </span>

        <div className="min-w-0 flex-1">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            My status
          </h2>

          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            {statuses.length
              ? `${statuses.length} ${
                  statuses.length === 1 ? "update" : "updates"
                } · ${totalViews} ${totalViews === 1 ? "view" : "views"} · ${formatStatusTime(
                  latest?.createdAt
                )}`
              : "Share a text, photo, or video update with your contacts."}
          </p>
        </div>

        <Button size="sm" onClick={onAdd} className="self-start sm:self-auto">
          <Plus size={16} />
          Add status
        </Button>
      </div>

      {statuses.length > 0 && (
        <div className="border-t border-slate-200 dark:border-slate-800">
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {newestFirst.map((status) => {
              const Icon = typeIcons[status.type] || Type;

              return (
                <div
                  key={status.id}
                  className="flex items-center gap-3 px-4 py-3 sm:px-5"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
                    <Icon size={17} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-800 dark:text-slate-100">
                      {getStatusPreviewText(status)}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {getStatusKind(status)} · {formatStatusTime(status.createdAt)}
                    </p>
                  </div>

                  <span className="hidden items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 sm:flex">
                    <Eye size={14} />
                    {getStatusViewCount(status)}
                  </span>

                  <button
                    type="button"
                    onClick={() => onView(status)}
                    className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-300 dark:hover:bg-indigo-500/10"
                  >
                    View
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(status)}
                    title="Delete status"
                    aria-label={`Delete ${getStatusKind(status).toLowerCase()} status`}
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

export default MyStatusCard;
