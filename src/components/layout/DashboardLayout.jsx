import { useState } from "react";
import { Bell, Menu, MessageCircle } from "lucide-react";

import Sidebar from "./Sidebar";
import { useChatStore } from "../../store/chatStore";
import { useNotificationStore } from "../../store/notificationStore";

// DashboardLayout arranges the chat application into columns.
//
// Mobile (< md): one panel at a time. The conversation list is shown
// until a chat is selected, then the chat window replaces it. The chat
// header's back button returns to the list.
// Tablet (md)  : conversation list + chat window.
// Desktop (xl) : conversation list + chat window + details panel.
//
// The navigation rail is shown on large screens and inside the mobile drawer.
function DashboardLayout({
  conversationList,
  chatWindow,
  detailsPanel,
  statusContent = null,
  assistantContent = null,
  onOpenContacts,
  onOpenGroups,
  onOpenMedia,
  onOpenNotifications,
}) {
  // Controls the slide-over navigation on small screens.
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Status and Pulse AI use this same shell so the sidebar and dialogs
  // keep working while the page occupies the full content area.
  const pageContent = statusContent ?? assistantContent;
  const isPageView = Boolean(pageContent);

  // On mobile, an open conversation takes over the screen. On wider
  // screens both columns stay visible, so this only affects small viewports.
  const activeChatId = useChatStore((state) => state.activeChatId);

  // The top bar bell shows the same unread count as the sidebar item.
  const unreadNotifications = useNotificationStore(
    (state) => state.notifications.filter((item) => !item.read).length
  );

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <div className="flex h-dvh overflow-hidden bg-slate-100 dark:bg-slate-950">
      {/* Desktop navigation rail */}
      <div className="hidden h-full shrink-0 lg:block">
        <Sidebar
          onOpenContacts={onOpenContacts}
          onOpenGroups={onOpenGroups}
          onOpenMedia={onOpenMedia}
          onOpenNotifications={onOpenNotifications}
        />
      </div>

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar for mobile and tablet. It stays visible on full-width
            pages. In the chat view it is hidden on phones while a
            conversation is open, because the chat header becomes the top bar. */}
        <header
          className={`h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-slate-900 lg:hidden ${
            isPageView || !activeChatId ? "flex" : "hidden md:flex"
          }`}
        >
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation"
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Menu size={22} />
          </button>

          <div className="flex items-center gap-2">
            <MessageCircle size={20} className="text-indigo-600" />
            <span className="font-bold text-slate-900 dark:text-white">
              PulseChat
            </span>
          </div>

          {/* Notifications are available without opening the drawer. */}
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label={
              unreadNotifications > 0
                ? `Notifications, ${unreadNotifications} unread`
                : "Notifications"
            }
            className="relative rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Bell size={20} />

            {unreadNotifications > 0 && (
              <span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white ring-2 ring-white dark:ring-slate-900">
                {unreadNotifications > 99 ? "99+" : unreadNotifications}
              </span>
            )}
          </button>
        </header>

        {/* Full-width page (status or Pulse AI), or the three chat columns */}
        {isPageView ? (
          <div className="min-h-0 flex-1 overflow-hidden">{pageContent}</div>
        ) : (
          <div className="flex min-h-0 flex-1">
            {/* Column 1: conversation list.
                On phones it is hidden while a conversation is open. */}
            <section
              className={`w-full shrink-0 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 md:flex md:w-80 lg:w-96 ${
                activeChatId ? "hidden" : "flex"
              }`}
            >
              {conversationList}
            </section>

            {/* Column 2: chat window.
                On phones it only appears after a conversation is selected. */}
            <section
              className={`min-w-0 flex-1 flex-col bg-slate-50 dark:bg-slate-950 md:flex ${
                activeChatId ? "flex" : "hidden"
              }`}
            >
              {chatWindow}
            </section>

            {/* Column 3: conversation details */}
            <aside className="hidden w-80 shrink-0 flex-col border-l border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 xl:flex">
              {detailsPanel}
            </aside>
          </div>
        )}
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Dark overlay closes the drawer when clicked. */}
          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Close navigation"
            className="absolute inset-0 bg-slate-950/60"
          />

          <div className="relative h-full">
            <Sidebar
              expanded
              onNavigate={closeMobileMenu}
              onClose={closeMobileMenu}
              onOpenContacts={onOpenContacts}
              onOpenGroups={onOpenGroups}
              onOpenMedia={onOpenMedia}
              onOpenNotifications={onOpenNotifications}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default DashboardLayout;
