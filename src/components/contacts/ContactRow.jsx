import { MessageCircle, UserMinus, UserPlus } from "lucide-react";

import Avatar from "../common/Avatar";

// One person in the contacts dialog.
// The action buttons change depending on whether the person is already
// in the signed-in user's contact list.
function ContactRow({ user, isContact, onMessage, onAdd, onRemove }) {
  return (
    <div className="flex items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-slate-50 dark:hover:bg-slate-700/50">
      <Avatar
        src={user.avatar}
        name={user.name}
        size="md"
        online={user.online}
        showStatus
      />

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
          {user.name}
        </p>
        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
          @{user.username} · {user.online ? "Online" : "Offline"}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={() => onMessage(user)}
          title={`Message ${user.name}`}
          aria-label={`Message ${user.name}`}
          className="rounded-lg p-2 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-400"
        >
          <MessageCircle size={17} />
        </button>

        {isContact ? (
          <button
            type="button"
            onClick={() => onRemove(user)}
            title={`Remove ${user.name} from contacts`}
            aria-label={`Remove ${user.name} from contacts`}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-500/10 dark:hover:text-red-400"
          >
            <UserMinus size={17} />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onAdd(user)}
            title={`Add ${user.name} to contacts`}
            aria-label={`Add ${user.name} to contacts`}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-green-50 hover:text-green-600 dark:text-slate-400 dark:hover:bg-green-500/10 dark:hover:text-green-400"
          >
            <UserPlus size={17} />
          </button>
        )}
      </div>
    </div>
  );
}

export default ContactRow;
