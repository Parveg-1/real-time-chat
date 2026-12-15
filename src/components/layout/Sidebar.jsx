
import { useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  CircleDot,
  Image,
  LogOut,
  MessageCircle,
  Settings,
  Sparkles,
  UserRound,
  Users,
  UsersRound,
  X,
} from "lucide-react";

import Avatar from "../common/Avatar";
import { useAuthStore } from "../../store/authStore";
import { useNotificationStore } from "../../store/notificationStore";
import { useSettingsStore } from "../../store/settingsStore";
import { useStatusStore } from "../../store/statusStore";

// Main navigation items.
const navItems = [
  { id: "chats", label: "Chats", icon: MessageCircle, path: "/dashboard" },
  { id: "status", label: "Status", icon: CircleDot, path: "/status" },
  {
    id: "assistant",
    label: "AI Assistant",
    icon: Sparkles,
    path: "/assistant",
  },
  { id: "contacts", label: "Contacts", icon: Users },
  { id: "groups", label: "Groups", icon: UsersRound },
  { id: "media", label: "Media", icon: Image },
  { id: "notifications", label: "Notifications", icon: Bell },
];

// Sidebar is the main navigation rail.
function Sidebar({
  expanded = false,
  onNavigate,
  onClose,
  onOpenContacts,
  onOpenGroups,
  onOpenMedia,
  onOpenNotifications,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  // Read the signed-in user and logout action from the auth store.
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  // Count unread notifications.
  const unreadNotifications = useNotificationStore(
    (state) => state.notifications.filter((item) => !item.read).length
  );

  // Read online status visibility setting.
  const showOnlineStatus = useSettingsStore(
    (state) => state.showOnlineStatus
  );

  // Count unviewed, unexpired statuses from other users.
  const unreadStatuses = useStatusStore(
    (state) => state.getUnseenStatuses().length
  );

  // Open an account page.
  function handleOpenPage(path) {
    onNavigate?.();
    navigate(path);
  }

  // Sign out and return to login.
  function handleLogout() {
    logout();
    onNavigate?.();
    navigate("/login", { replace: true });
  }

  return (
    <div
      className={`flex h-full flex-col bg-slate-900 text-slate-300 ${
        expanded ? "w-72" : "w-20"
      }`}
    >
      {/* Brand and mobile close button */}
      <div
        className={`flex h-16 shrink-0 items-center border-b border-white/10 ${
          expanded ? "justify-between px-4" : "justify-center"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-950/40">
            <MessageCircle size={20} />
          </span>

          {expanded && (
            <span className="text-base font-bold text-white">
              PulseChat
            </span>
          )}
        </div>

        {expanded && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Main navigation */}
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-2 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.path
            ? location.pathname === item.path
            : false;

          return (
            <button
              key={item.id}
              type="button"
              title={expanded ? undefined : item.label}
              aria-current={isActive ? "page" : undefined}
              aria-label={
                item.id === "notifications" && unreadNotifications > 0
                  ? `${item.label}, ${unreadNotifications} unread`
                  : item.id === "status" && unreadStatuses > 0
                    ? `${item.label}, ${unreadStatuses} new`
                    : item.label
              }
              onClick={() => {
                if (item.path) {
                  onNavigate?.();
                  navigate(item.path);
                  return;
                }

                if (item.id === "contacts") {
                  onOpenContacts?.();
                  onNavigate?.();
                  return;
                }

                if (item.id === "groups") {
                  onOpenGroups?.();
                  onNavigate?.();
                  return;
                }

                if (item.id === "media") {
                  onOpenMedia?.();
                  onNavigate?.();
                  return;
                }

                if (item.id === "notifications") {
                  onOpenNotifications?.();
                  onNavigate?.();
                  return;
                }

                onNavigate?.();
              }}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                expanded ? "" : "justify-center"
              } ${
                isActive
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-950/40"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className="relative shrink-0">
                <Icon size={20} />

                {/* Status badge in collapsed sidebar */}
                {!expanded &&
                  item.id === "status" &&
                  unreadStatuses > 0 && (
                    <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-green-500 px-1 text-[9px] font-bold text-white ring-2 ring-slate-900">
                      {unreadStatuses > 99 ? "99+" : unreadStatuses}
                    </span>
                  )}

                {/* Notification badge in collapsed sidebar */}
                {!expanded &&
                  item.id === "notifications" &&
                  unreadNotifications > 0 && (
                    <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white ring-2 ring-slate-900">
                      {unreadNotifications > 99
                        ? "99+"
                        : unreadNotifications}
                    </span>
                  )}
              </span>

              {expanded && (
                <span className="flex-1 text-left">
                  {item.label}
                </span>
              )}

              {/* Status badge in expanded sidebar */}
              {expanded &&
                item.id === "status" &&
                unreadStatuses > 0 && (
                  <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-green-500 px-1.5 text-[10px] font-bold text-white">
                    {unreadStatuses > 99 ? "99+" : unreadStatuses}
                  </span>
                )}

              {/* Notification badge in expanded sidebar */}
              {expanded &&
                item.id === "notifications" &&
                unreadNotifications > 0 && (
                  <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-rose-500 px-1.5 text-[10px] font-bold text-white">
                    {unreadNotifications > 99
                      ? "99+"
                      : unreadNotifications}
                  </span>
                )}
            </button>
          );
        })}
      </nav>

      {/* Profile and settings */}
      <div className="shrink-0 border-t border-white/10 p-2">
        <button
          type="button"
          title={expanded ? undefined : "Profile"}
          aria-label="Profile"
          onClick={() => handleOpenPage("/profile")}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white ${
            expanded ? "" : "justify-center"
          }`}
        >
          <UserRound size={20} className="shrink-0" />
          {expanded && <span>Profile</span>}
        </button>

        <button
          type="button"
          title={expanded ? undefined : "Settings"}
          aria-label="Settings"
          onClick={() => handleOpenPage("/settings")}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white ${
            expanded ? "" : "justify-center"
          }`}
        >
          <Settings size={20} className="shrink-0" />
          {expanded && <span>Settings</span>}
        </button>
      </div>

      {/* Signed-in user and logout */}
      <div className="shrink-0 border-t border-white/10 p-2">
        <div
          className={`flex items-center gap-3 rounded-xl px-2 py-2 ${
            expanded ? "" : "justify-center"
          }`}
        >
          <Avatar
            src={user?.avatar}
            name={user?.name}
            size="sm"
            online={Boolean(user?.online)}
            showStatus={showOnlineStatus}
          />

          {expanded && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {user?.name}
              </p>
              <p className="truncate text-xs text-slate-400">
                @{user?.username}
              </p>
            </div>
          )}
        </div>

        <button
          type="button"
          title={expanded ? undefined : "Log out"}
          aria-label="Log out"
          onClick={handleLogout}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-red-500/15 hover:text-red-300 ${
            expanded ? "" : "justify-center"
          }`}
        >
          <LogOut size={20} className="shrink-0" />
          {expanded && <span>Log out</span>}
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
