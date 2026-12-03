import { useState } from "react";
import { MessageCircle } from "lucide-react";

import ChatHeader from "./ChatHeader";
import MessageComposer from "./MessageComposer";
import MessageList from "./MessageList";
import MessageSearchBar from "./MessageSearchBar";
import { useChatStore } from "../../store/chatStore";

// Shown when no conversation has been selected yet.
function NoChatSelected() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center border-b border-slate-200 px-4 dark:border-slate-800">
        <p className="font-semibold text-slate-900 dark:text-white">
          Conversation
        </p>
      </div>

      <div className="flex flex-1 items-center justify-center p-6">
        <div className="max-w-sm text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
            <MessageCircle size={30} />
          </div>

          <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
            Select a conversation
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Choose a chat from the list to see its messages here.
          </p>
        </div>
      </div>
    </div>
  );
}

// ChatWindow combines the header, message list, and composer area.
function ChatWindow({ onOpenGroupInfo }) {
  const [searchOpen, setSearchOpen] = useState(false);

  const chats = useChatStore((state) => state.chats);
  const activeChatId = useChatStore((state) => state.activeChatId);
  const editingMessageId = useChatStore((state) => state.editingMessageId);
  const clearHighlight = useChatStore((state) => state.clearHighlight);
  const closeChat = useChatStore((state) => state.closeChat);

  // Find the selected conversation in the store.
  const activeChat = chats.find((chat) => chat.id === activeChatId) ?? null;

  function handleToggleSearch() {
    if (searchOpen) clearHighlight();
    setSearchOpen((open) => !open);
  }

  function handleCloseSearch() {
    setSearchOpen(false);
    clearHighlight();
  }

  // The mobile back button should leave the chat and close its search.
  function handleBack() {
    handleCloseSearch();
    closeChat();
  }

  if (!activeChat) {
    return <NoChatSelected />;
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <ChatHeader
        chat={activeChat}
        searchOpen={searchOpen}
        onToggleSearch={handleToggleSearch}
        onOpenDetails={onOpenGroupInfo}
        onBack={handleBack}
      />
      {searchOpen && (
        <MessageSearchBar
          key={activeChat.id}
          chat={activeChat}
          onClose={handleCloseSearch}
        />
      )}
      <MessageList chat={activeChat} />
      {/* key resets the draft and emoji picker when the chat or edit target changes. */}
      <MessageComposer
        key={`${activeChat.id}-${editingMessageId ?? "compose"}`}
        chat={activeChat}
      />
    </div>
  );
}

export default ChatWindow;
