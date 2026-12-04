import { Eye, X } from "lucide-react";

import Avatar from "../common/Avatar";
import { users } from "../../data/users.js";
import {
  formatStatusTime,
  getStatusViews,
  getStatusViewCount,
} from "../../utils/statusUtils";

// The list of mock people who have viewed the signed-in user's status.
function StatusViewersList({ status, onClose }) {
  const views = [...getStatusViews(status)].sort(
    (a, b) => new Date(b.viewedAt).getTime() - new Date(a.viewedAt).getTime()
  );

  return (
    <div className="flex h-full flex-col bg-slate-900 text-white">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
        <div className="flex items-center gap-2">
          <Eye size={18} className="text-indigo-300" />
          <h3 className="text-sm font-semibold">
            {getStatusViewCount(status)}{" "}
            {getStatusViewCount(status) === 1 ? "view" : "views"}
          </h3>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close viewers list"
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          <X size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {views.length === 0 ? (
          <p className="px-3 py-8 text-center text-sm text-slate-400">
            No views yet. Your contacts will appear here after they watch this
            update.
          </p>
        ) : (
          <ul className="space-y-1">
            {views.map((view) => {
              const user = users.find((item) => item.id === view.userId);

              if (!user) return null;

              return (
                <li
                  key={`${view.userId}-${view.viewedAt}`}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5"
                >
                  <Avatar src={user.avatar} name={user.name} size="sm" />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-slate-400">
                      {formatStatusTime(view.viewedAt)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export default StatusViewersList;
