import { lazy, Suspense, useState } from "react";

import ChatWindow from "../components/chat/ChatWindow";
import ConversationDetails from "../components/chat/ConversationDetails";
import ConversationList from "../components/chat/ConversationList";
import Loader from "../components/common/Loader";
import DashboardLayout from "../components/layout/DashboardLayout";

// The status dashboard is only loaded when that page is opened.
const StatusPage = lazy(() => import("./StatusPage"));

// The Pulse AI assistant follows the same lazy-loading pattern.
const AssistantPage = lazy(() => import("./AssistantPage"));

// Large dialogs are loaded only when they are first opened.
const ContactsModal = lazy(
  () => import("../components/contacts/ContactsModal")
);
const GroupsModal = lazy(() => import("../components/groups/GroupsModal"));
const CreateGroupModal = lazy(
  () => import("../components/groups/CreateGroupModal")
);
const GroupInfoModal = lazy(
  () => import("../components/groups/GroupInfoModal")
);
const SharedMediaModal = lazy(
  () => import("../components/media/SharedMediaModal")
);
const NotificationsPanel = lazy(
  () => import("../components/notifications/NotificationsPanel")
);

// The Dashboard is the main application page.
// It composes the conversation list, chat window, details panel, and dialogs.
// Passing view="status" or view="assistant" keeps the same shell while
// showing the Status page or Pulse AI.
function Dashboard({ view = "chats" }) {
  const [contactsOpen, setContactsOpen] = useState(false);
  const [groupsOpen, setGroupsOpen] = useState(false);
  const [createGroupOpen, setCreateGroupOpen] = useState(false);
  const [groupInfoOpen, setGroupInfoOpen] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const isStatusView = view === "status";
  const isAssistantView = view === "assistant";

  function openContacts() {
    setContactsOpen(true);
  }

  function openGroups() {
    setGroupsOpen(true);
  }

  function openCreateGroup() {
    setGroupsOpen(false);
    setCreateGroupOpen(true);
  }

  function openMedia() {
    setMediaOpen(true);
  }

  function openNotifications() {
    setNotificationsOpen(true);
  }

  return (
    <>
      <DashboardLayout
        conversationList={
          <ConversationList
            onOpenContacts={openContacts}
            onCreateGroup={openCreateGroup}
          />
        }
        chatWindow={
          <ChatWindow onOpenGroupInfo={() => setGroupInfoOpen(true)} />
        }
        detailsPanel={
          <ConversationDetails
            onManageGroup={() => setGroupInfoOpen(true)}
          />
        }
        statusContent={
          isStatusView ? (
            <Suspense
              fallback={
                <div className="grid h-full place-items-center bg-slate-50 dark:bg-slate-950">
                  <Loader text="Loading status…" />
                </div>
              }
            >
              <StatusPage />
            </Suspense>
          ) : null
        }
        assistantContent={
          isAssistantView ? (
            <Suspense
              fallback={
                <div className="grid h-full place-items-center bg-slate-50 dark:bg-slate-950">
                  <Loader text="Loading Pulse AI…" />
                </div>
              }
            >
              <AssistantPage />
            </Suspense>
          ) : null
        }
        onOpenContacts={openContacts}
        onOpenGroups={openGroups}
        onOpenMedia={openMedia}
        onOpenNotifications={openNotifications}
      />

      {contactsOpen && (
        <Suspense fallback={null}>
          <ContactsModal isOpen onClose={() => setContactsOpen(false)} />
        </Suspense>
      )}

      {groupsOpen && (
        <Suspense fallback={null}>
          <GroupsModal
            isOpen
            onClose={() => setGroupsOpen(false)}
            onCreateGroup={openCreateGroup}
          />
        </Suspense>
      )}

      {createGroupOpen && (
        <Suspense fallback={null}>
          <CreateGroupModal
            isOpen
            onClose={() => setCreateGroupOpen(false)}
          />
        </Suspense>
      )}

      {groupInfoOpen && (
        <Suspense fallback={null}>
          <GroupInfoModal isOpen onClose={() => setGroupInfoOpen(false)} />
        </Suspense>
      )}

      {mediaOpen && (
        <Suspense fallback={null}>
          <SharedMediaModal isOpen onClose={() => setMediaOpen(false)} />
        </Suspense>
      )}

      {notificationsOpen && (
        <Suspense fallback={null}>
          <NotificationsPanel
            onClose={() => setNotificationsOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
}

export default Dashboard;
