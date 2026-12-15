import {
  ASSISTANT_RESPONSE_RULES,
  FALLBACK_REPLIES,
} from "../data/assistant.js";

// Escape special characters before using a keyword inside a RegExp.
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Match a keyword as a whole word or phrase. Whole-word matching stops
// short keywords like "hi" from matching unrelated words like "this".
function matchesKeyword(text, keyword) {
  const pattern = new RegExp(`\\b${escapeRegExp(keyword)}\\b`, "i");
  return pattern.test(text);
}

// Pick a predefined reply for the user's message.
// messageCount rotates the available replies so repeated questions do not
// always produce exactly the same text. It is deterministic, which also
// keeps the behaviour easy to test.
export function getAssistantReply(text, messageCount = 0) {
  const normalized = String(text ?? "").toLowerCase().trim();

  if (!normalized) return FALLBACK_REPLIES[0];

  const rule = ASSISTANT_RESPONSE_RULES.find((item) =>
    item.keywords.some((keyword) => matchesKeyword(normalized, keyword))
  );

  if (rule) {
    const index = Math.abs(messageCount) % rule.replies.length;
    return rule.replies[index];
  }

  const fallbackIndex = Math.abs(messageCount) % FALLBACK_REPLIES.length;
  return FALLBACK_REPLIES[fallbackIndex];
}

// Build a short conversation title from the first user message.
export function makeConversationTitle(text, maxLength = 42) {
  const clean = String(text ?? "").replace(/\s+/g, " ").trim();

  if (clean.length <= maxLength) return clean;

  return `${clean.slice(0, maxLength).trimEnd()}…`;
}

// A one-line preview for the chat history list.
export function getConversationPreview(conversation) {
  const messages = conversation?.messages ?? [];

  if (messages.length === 0) return "Start a new conversation";

  const lastMessage = messages.at(-1);

  if (lastMessage.kind === "welcome") return "Ask me anything";

  if (lastMessage.role === "user") return `You: ${lastMessage.text}`;

  return lastMessage.text;
}
