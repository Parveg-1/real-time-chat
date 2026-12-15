import { useEffect, useState } from "react";

import AssistantChat from "../components/assistant/AssistantChat";
import AssistantHistory from "../components/assistant/AssistantHistory";
import Loader from "../components/common/Loader";
import { useAssistantStore } from "../store/assistantStore";

// The Pulse AI assistant page.
// It reuses the dashboard shell, so the sidebar and dialogs keep working.
function AssistantPage() {
  const [historyOpen, setHistoryOpen] = useState(false);

  const conversations = useAssistantStore((state) => state.conversations);
  const activeConversationId = useAssistantStore(
    (state) => state.activeConversationId
  );
  const selectConversation = useAssistantStore(
    (state) => state.selectConversation
  );
  const startNewChat = useAssistantStore((state) => state.startNewChat);

  // Normally the persisted store always has one conversation. This keeps the
  // page usable if the saved history was cleared or is empty.
  useEffect(() => {
    if (conversations.length === 0) startNewChat();
  }, [conversations.length, startNewChat]);

  // The mobile history drawer closes with the Escape key.
  useEffect(() => {
    if (!historyOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") setHistoryOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [historyOpen]);

  const activeConversation =
    conversations.find(
      (conversation) => conversation.id === activeConversationId
    ) ??
    conversations[0] ??
    null;

  function handleSelectConversation(conversationId) {
    selectConversation(conversationId);
    setHistoryOpen(false);
  }

  function handleNewChat() {
    startNewChat();
    setHistoryOpen(false);
  }

  if (!activeConversation) {
    return (
      <div className="grid h-full place-items-center bg-slate-50 dark:bg-slate-950">
        <Loader text="Preparing Pulse AI…" />
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-0 overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Desktop history column */}
      <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-white lg:block xl:w-80 dark:border-slate-800 dark:bg-slate-900">
        <AssistantHistory
          onNewChat={handleNewChat}
          onSelect={handleSelectConversation}
        />
      </aside>

      {/* Mobile history drawer */}
      {historyOpen && (
        <div className="absolute inset-0 z-30 flex lg:hidden">
          <button
            type="button"
            onClick={() => setHistoryOpen(false)}
            aria-label="Close chat history"
            className="absolute inset-0 bg-slate-950/60"
          />

          <div className="relative flex h-full w-72 max-w-[85%] flex-col bg-white shadow-2xl dark:bg-slate-900">
            <AssistantHistory
              onNewChat={handleNewChat}
              onSelect={handleSelectConversation}
              onClose={() => setHistoryOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Active conversation */}
      <section className="flex min-w-0 flex-1 flex-col">
        <AssistantChat
          conversation={activeConversation}
          onNewChat={handleNewChat}
          onOpenHistory={() => setHistoryOpen(true)}
        />
      </section>
    </div>
  );
}

export default AssistantPage;
