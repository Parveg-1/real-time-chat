import { lazy, Suspense, useState } from "react";

import ChatWindow from "../components/chat/ChatWindow";
import ConversationDetails from "../components/chat/ConversationDetails";
import ConversationList from "../components/chat/ConversationList";
import DashboardLayout from "../components/layout/DashboardLayout";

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
function Dashboard() {
  const [contactsOpen, setContactsOpen] = useState(false);
  const [groupsOpen, setGroupsOpen] = useState(false);
  const [createGroupOpen, setCreateGroupOpen] = useState(false);
  const [groupInfoOpen, setGroupInfoOpen] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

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
