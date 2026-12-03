import { useEffect, useMemo, useRef, useState } from "react";

import Avatar from "../common/Avatar";
import DateSeparator from "./DateSeparator";
import MessageBubble from "./MessageBubble";
import MediaViewerModal from "../media/MediaViewerModal";
import { useAuthStore } from "../../store/authStore";
import { useChatStore } from "../../store/chatStore";
import { groupMessagesByDate } from "../../utils/chatUtils";

// Shown when a conversation has no messages yet (for example, chat-9).
function EmptyConversation({ chat }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col items-center justify-center bg-slate-50 p-6 text-center dark:bg-slate-950">
      <Avatar src={chat.avatar} name={chat.name} size="xl" />

      <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
        {chat.name}
      </h3>

      <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
        {chat.type === "group"
          ? "No messages yet. This group is ready for its first message."
          : `No messages yet. Say hello to ${chat.name}.`}
      </p>
    </div>
  );
}

// MessageList shows every message in the active conversation.
function MessageList({ chat }) {
  // The image that is currently open in the larger preview.
  const [viewerMessage, setViewerMessage] = useState(null);

  // All messages come from the store. They are filtered per conversation.
  const allMessages = useChatStore((state) => state.messages);
  const toggleReaction = useChatStore((state) => state.toggleReaction);
  const highlightedMessageId = useChatStore(
    (state) => state.highlightedMessageId
  );
  const currentUserId = useAuthStore((state) => state.user?.id);

  // Used to scroll to the newest message.
  const bottomRef = useRef(null);

  const chatMessages = useMemo(() => {
    return allMessages
      .filter((message) => message.chatId === chat.id)
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }, [allMessages, chat.id]);

  // Group messages under date headings.
  const messageGroups = useMemo(
    () => groupMessagesByDate(chatMessages),
    [chatMessages]
  );

  // Quick lookup for replied messages.
  const messagesById = useMemo(
    () => new Map(chatMessages.map((message) => [message.id, message])),
    [chatMessages]
  );

  // Scroll to the bottom when the chat changes or a message is added.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [chat.id, chatMessages.length]);

  // Scroll to the message chosen in the search results.
  useEffect(() => {
    if (!highlightedMessageId) return;

    document
      .getElementById(`message-${highlightedMessageId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [highlightedMessageId, chatMessages.length]);

  if (chatMessages.length === 0) {
    return <EmptyConversation chat={chat} />;
  }

  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto bg-slate-50 px-4 pb-4 pt-2 dark:bg-slate-950">
        {messageGroups.map((group) => (
          <div key={group.key}>
            <DateSeparator date={group.date} />

            {group.messages.map((message, index) => {
              const previousMessage = group.messages[index - 1];
              const isOwn = message.senderId === currentUserId;

              // Start a new run when the sender changes.
              const startsRun =
                !previousMessage ||
                previousMessage.senderId !== message.senderId;

              const showAvatar = !isOwn && startsRun;
              const showName =
                !isOwn && startsRun && chat.type === "group";

              return (
                <MessageBubble
                  key={message.id}
                  message={message}
                  isOwn={isOwn}
                  showAvatar={showAvatar}
                  showName={showName}
                  currentUserId={currentUserId}
                  highlighted={message.id === highlightedMessageId}
                  onToggleReaction={(emoji) =>
                    toggleReaction(message.id, emoji, currentUserId)
                  }
                  onViewImage={setViewerMessage}
                  replyMessage={
                    message.replyToId
                      ? messagesById.get(message.replyToId)
                      : null
                  }
                />
              );
            })}
          </div>
        ))}

        {/* Scrolling target for the newest message. */}
        <div ref={bottomRef} />
      </div>

      {viewerMessage && (
        <MediaViewerModal
          message={viewerMessage}
          onClose={() => setViewerMessage(null)}
        />
      )}
    </>
  );
}

export default MessageList;
