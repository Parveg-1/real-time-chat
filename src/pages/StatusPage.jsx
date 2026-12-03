
import { useState } from "react";
import { Plus, X, ChevronLeft, ChevronRight } from "lucide-react";

import Avatar from "../components/common/Avatar";
import { users, CURRENT_USER_ID } from "../data/users.js";
import { useStatusStore } from "../store/statusStore";

// Format status time.
function getStatusTime(createdAt) {
  const minutes = Math.floor(
    (Date.now() - new Date(createdAt).getTime()) / 60000
  );

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} minutes ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hours ago`;

  return `${Math.floor(hours / 24)} days ago`;
}

function StatusPage() {
  const statuses = useStatusStore((state) => state.statuses);
  const addStatus = useStatusStore((state) => state.addStatus);
  const markAsViewed = useStatusStore((state) => state.markAsViewed);

  const [selectedStatus, setSelectedStatus] = useState(null);

  // Find the user who created a status.
  function getStatusUser(status) {
    return users.find((user) => user.id === status.userId);
  }

  // Group statuses by user.
  const groupedStatuses = users
    .map((user) => ({
      user,
      statuses: statuses.filter(
        (status) => status.userId === user.id
      ),
    }))
    .filter((group) => group.statuses.length > 0);

  const myStatuses = statuses.filter(
    (status) => status.userId === CURRENT_USER_ID
  );

  // Open a status.
  function openStatus(status) {
    setSelectedStatus(status);
    markAsViewed(status.id);
  }

  // Add a sample text status.
  function handleAddStatus() {
    const content = window.prompt("Write your status:");

    if (!content?.trim()) return;

    addStatus({
      type: "text",
      content,
      background: "#4f46e5",
    });
  }

  // Move between statuses of the same user.
  function changeStatus(direction) {
    if (!selectedStatus) return;

    const userStatuses = statuses.filter(
      (status) => status.userId === selectedStatus.userId
    );

    const currentIndex = userStatuses.findIndex(
      (status) => status.id === selectedStatus.id
    );

    const nextIndex = currentIndex + direction;

    if (nextIndex >= 0 && nextIndex < userStatuses.length) {
      openStatus(userStatuses[nextIndex]);
    } else {
      setSelectedStatus(null);
    }
  }

  return (
    <div className="flex h-full flex-col bg-slate-50">
      {/* Page header */}
      <div className="border-b bg-white px-6 py-4">
        <h1 className="text-xl font-bold text-slate-800">Status</h1>
        <p className="text-sm text-slate-500">
          Share updates with your contacts
        </p>
      </div>

      <div className="mx-auto w-full max-w-3xl flex-1 overflow-y-auto p-6">
        {/* My status */}
        <div className="mb-6 rounded-xl bg-white p-4 shadow-sm">
          <h2 className="mb-4 font-semibold text-slate-800">
            My Status
          </h2>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar
                src={users.find((user) => user.id === CURRENT_USER_ID)?.avatar}
                name={users.find((user) => user.id === CURRENT_USER_ID)?.name}
                size="lg"
              />

              <button
                type="button"
                onClick={handleAddStatus}
                aria-label="Add status"
                className="absolute -bottom-1 -right-1 rounded-full border-2 border-white bg-green-500 p-1 text-white"
              >
                <Plus size={14} />
              </button>
            </div>

            <div className="flex-1">
              <p className="font-medium text-slate-800">
                {users.find((user) => user.id === CURRENT_USER_ID)?.name || "You"}
              </p>

              <p className="text-sm text-slate-500">
                {myStatuses.length
                  ? `${myStatuses.length} status update(s)`
                  : "No status updates"}
              </p>
            </div>

            {myStatuses.length > 0 && (
              <button
                type="button"
                onClick={() => openStatus(myStatuses[0])}
                className="text-sm font-medium text-indigo-600"
              >
                View
              </button>
            )}
          </div>
        </div>

        {/* Recent updates */}
        <div className="rounded-xl bg-white p-4 shadow-sm">
          <h2 className="mb-4 font-semibold text-slate-800">
            Recent Updates
          </h2>

          {groupedStatuses.filter(
            (group) => group.user.id !== CURRENT_USER_ID
          ).length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              No status updates from your contacts yet.
            </p>
          ) : (
            <div className="space-y-4">
              {groupedStatuses
                .filter((group) => group.user.id !== CURRENT_USER_ID)
                .map(({ user, statuses: userStatuses }) => {
                  const hasUnseen = userStatuses.some(
                    (status) => !status.viewed
                  );

                  const latestStatus =
                    userStatuses[userStatuses.length - 1];

                  return (
                    <button
                      key={user.id}
                      type="button"
                      onClick={() => openStatus(latestStatus)}
                      className="flex w-full items-center gap-4 rounded-lg p-2 text-left transition hover:bg-slate-50"
                    >
                      <div
                        className={`rounded-full p-[3px] ${
                          hasUnseen
                            ? "bg-green-500"
                            : "bg-slate-300"
                        }`}
                      >
                        <div className="rounded-full border-2 border-white">
                          <Avatar
                            src={user.avatar}
                            name={user.name}
                            size="lg"
                          />
                        </div>
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-slate-800">
                          {user.name}
                        </p>

                        <p className="text-sm text-slate-500">
                          {getStatusTime(latestStatus.createdAt)}
                        </p>
                      </div>

                      <span className="text-xs text-slate-400">
                        {userStatuses.length} update(s)
                      </span>
                    </button>
                  );
                })}
            </div>
          )}
        </div>
      </div>

      {/* Status viewer */}
      {selectedStatus && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <div
            className="relative flex h-[80vh] w-full max-w-md flex-col justify-between overflow-hidden rounded-2xl p-6 text-white"
            style={{
              backgroundColor: selectedStatus.background || "#4f46e5",
            }}
          >
            {/* Progress bars */}
            <div className="absolute left-4 right-4 top-3 h-1 rounded bg-white/30">
              <div className="h-full w-full rounded bg-white" />
            </div>

            {/* Viewer header */}
            <div className="mt-4 flex items-center gap-3">
              {(() => {
                const user = getStatusUser(selectedStatus);

                return (
                  <>
                    <Avatar
                      src={user?.avatar}
                      name={user?.name}
                      size="sm"
                    />
                    <div className="flex-1">
                      <p className="font-semibold">
                        {user?.name || "Unknown user"}
                      </p>
                      <p className="text-xs text-white/70">
                        {getStatusTime(selectedStatus.createdAt)}
                      </p>
                    </div>
                  </>
                );
              })()}

              <button
                type="button"
                onClick={() => setSelectedStatus(null)}
                aria-label="Close status"
              >
                <X size={24} />
              </button>
            </div>

            {/* Status content */}
            <div className="flex flex-1 items-center justify-center px-4 text-center">
              <p className="break-words text-3xl font-semibold">
                {selectedStatus.content}
              </p>
            </div>

            {/* Previous / next buttons */}
            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => changeStatus(-1)}
                className="rounded-full bg-white/20 p-3"
                aria-label="Previous status"
              >
                <ChevronLeft />
              </button>

              <button
                type="button"
                onClick={() => changeStatus(1)}
                className="rounded-full bg-white/20 p-3"
                aria-label="Next status"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StatusPage;
