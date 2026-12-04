import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { CircleDot, Clock3, Eye, Plus } from "lucide-react";

import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import CreateStatusModal from "../components/status/CreateStatusModal";
import MyStatusCard from "../components/status/MyStatusCard";
import StatusUpdateRow from "../components/status/StatusUpdateRow";
import StatusViewer from "../components/status/StatusViewer";
import { CURRENT_USER_ID, users } from "../data/users.js";
import { useAuthStore } from "../store/authStore";
import { useStatusStore } from "../store/statusStore";
import {
  getStatusKind,
  getStatusPreviewText,
  groupStatusesByUser,
  hasStatusBeenViewed,
  isStatusActive,
  sortGroupsByLatest,
  splitStatusGroups,
} from "../utils/statusUtils";

// A heading, empty state, and list of grouped status updates.
function StatusSection({
  title,
  description,
  groups,
  currentUserId,
  onOpen,
  emptyMessage,
  EmptyIcon,
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            {title}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {description}
          </p>
        </div>

        {groups.length > 0 && (
          <span className="grid h-5 min-w-5 place-items-center rounded-full bg-slate-100 px-1.5 text-[10px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            {groups.length}
          </span>
        )}
      </div>

      {groups.length === 0 ? (
        <div className="flex flex-col items-center px-4 py-8 text-center">
          <span className="mb-2 grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
            <EmptyIcon size={19} />
          </span>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {emptyMessage}
          </p>
        </div>
      ) : (
        <div className="space-y-0.5 p-2">
          {groups.map((group) => (
            <StatusUpdateRow
              key={group.user.id}
              user={group.user}
              statuses={group.statuses}
              currentUserId={currentUserId}
              onOpen={() => onOpen(group.user.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

// The Status dashboard: My status, unseen updates, viewed updates, and viewer.
function StatusPage() {
  const authUser = useAuthStore((state) => state.user);
  const statuses = useStatusStore((state) => state.statuses);
  const deleteStatus = useStatusStore((state) => state.deleteStatus);
  const removeExpiredStatuses = useStatusStore(
    (state) => state.removeExpiredStatuses
  );

  const currentUserId = authUser?.id || CURRENT_USER_ID;
  const currentUser =
    users.find((user) => user.id === currentUserId) ||
    users.find((user) => user.id === CURRENT_USER_ID);

  const [composerOpen, setComposerOpen] = useState(false);
  const [viewer, setViewer] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Expire old statuses on load and once a minute while this page is open.
  useEffect(() => {
    removeExpiredStatuses();

    const intervalId = setInterval(removeExpiredStatuses, 60 * 1000);

    return () => clearInterval(intervalId);
  }, [removeExpiredStatuses]);

  const activeStatuses = useMemo(
    () => statuses.filter((status) => isStatusActive(status)),
    [statuses]
  );

  const allGroups = useMemo(
    () => sortGroupsByLatest(groupStatusesByUser(activeStatuses, users)),
    [activeStatuses]
  );

  const myGroup = useMemo(
    () => allGroups.find((group) => group.user.id === currentUserId),
    [allGroups, currentUserId]
  );

  const contactGroups = useMemo(
    () => allGroups.filter((group) => group.user.id !== currentUserId),
    [allGroups, currentUserId]
  );

  const { recent, viewed } = useMemo(
    () => splitStatusGroups(allGroups, currentUserId),
    [allGroups, currentUserId]
  );

  // Open the viewer at a specific group. For contact updates, start at the
  // first unseen status so the green ring opens where the user left off.
  function openViewer(groups, userId, startStatusId) {
    const groupIndex = groups.findIndex((group) => group.user.id === userId);

    if (groupIndex < 0) return;

    const groupStatuses = groups[groupIndex].statuses;
    let statusIndex = startStatusId
      ? groupStatuses.findIndex((status) => status.id === startStatusId)
      : groupStatuses.findIndex(
          (status) => !hasStatusBeenViewed(status, currentUserId)
        );

    if (statusIndex < 0) statusIndex = 0;

    setViewer({ groups, groupIndex, statusIndex });
  }

  function openMyStatus(status) {
    if (!myGroup) return;
    openViewer([myGroup], currentUserId, status?.id);
  }

  function handleDelete() {
    if (!deleteTarget) return;

    if (deleteStatus(deleteTarget.id)) {
      toast.success("Status deleted.");
    } else {
      toast.error("This status could not be deleted.");
    }

    setDeleteTarget(null);
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-slate-50 dark:bg-slate-950">
      {/* Page header */}
      <div className="shrink-0 border-b border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-900 sm:px-6">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300">
              <CircleDot size={21} />
            </span>
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                Status
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                Share updates with your contacts
              </p>
            </div>
          </div>

          <Button
            size="sm"
            onClick={() => setComposerOpen(true)}
            aria-label="Add status"
            className="shrink-0"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">Add status</span>
          </Button>
        </div>
      </div>

      {/* Dashboard content */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-3xl space-y-5 p-4 sm:p-6">
          <MyStatusCard
            currentUser={authUser || currentUser}
            statuses={myGroup?.statuses || []}
            onAdd={() => setComposerOpen(true)}
            onView={openMyStatus}
            onDelete={setDeleteTarget}
          />

          <StatusSection
            title="Recent updates"
            description="Unseen updates from your contacts"
            groups={recent}
            currentUserId={currentUserId}
            onOpen={(userId) => openViewer(contactGroups, userId)}
            emptyMessage="You are all caught up. New contact updates will appear here."
            EmptyIcon={Clock3}
          />

          <StatusSection
            title="Viewed updates"
            description="Updates you have already watched"
            groups={viewed}
            currentUserId={currentUserId}
            onOpen={(userId) => openViewer(contactGroups, userId)}
            emptyMessage="Updates you view will appear here."
            EmptyIcon={Eye}
          />
        </div>
      </div>

      {composerOpen && (
        <CreateStatusModal onClose={() => setComposerOpen(false)} />
      )}

      {viewer && (
        <StatusViewer
          groups={viewer.groups}
          initialGroupIndex={viewer.groupIndex}
          initialStatusIndex={viewer.statusIndex}
          onClose={() => setViewer(null)}
        />
      )}

      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete status?"
        size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setDeleteTarget(null)}
            >
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">
          This update will be removed from your status list immediately.
        </p>

        {deleteTarget && (
          <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <span className="mb-0.5 block text-xs font-medium text-slate-400">
              {getStatusKind(deleteTarget)} status
            </span>
            {getStatusPreviewText(deleteTarget)}
          </div>
        )}
      </Modal>
    </div>
  );
}

export default StatusPage;
