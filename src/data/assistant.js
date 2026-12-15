// Content for the frontend-only Pulse AI assistant.
// No external AI service is called. Every answer below is a simple mock
// response that is selected by matching keywords in the user's message.

// The assistant's profile information.
export const ASSISTANT = {
  id: "pulse-ai",
  name: "Pulse AI",
  description: "AI assistant inside PulseChat",
};

// Heading and welcome text shown at the start of every new chat.
export const ASSISTANT_GREETING = "Hi, I'm Pulse AI 👋";

export const WELCOME_MESSAGE =
  "I can help you draft replies, catch up on conversations, plan your day, or brainstorm ideas. What would you like to do?";

// Questions offered on the welcome screen. Clicking one sends it as a message.
// The icon names are mapped to Lucide components in AssistantWelcome.jsx.
export const SUGGESTED_QUESTIONS = [
  {
    id: "summarize",
    text: "Summarize my unread chats",
    icon: "messages",
  },
  {
    id: "draft",
    text: "Draft a friendly reply",
    icon: "pen",
  },
  {
    id: "plan",
    text: "Help me plan my day",
    icon: "calendar",
  },
  {
    id: "tip",
    text: "Share a productivity tip",
    icon: "lightbulb",
  },
];

// Keyword rules used by getAssistantReply().
// The first rule with a matching keyword wins, so more specific phrases
// should come before shorter, more general ones.
export const ASSISTANT_RESPONSE_RULES = [
  {
    id: "summary",
    keywords: [
      "summarize",
      "summarise",
      "summary",
      "unread",
      "catch up",
      "catch-up",
    ],
    replies: [
      "Here is a quick way to catch up in PulseChat:\n\n• Open chats that show an unread badge first.\n• Check Status for recent contact updates.\n• Use the search bar to find a specific topic or person.\n\nI cannot read your live conversations in this frontend demo, but with a backend connection I could summarize them for you.",
      "To get on top of your conversations:\n\n1. Start with the chats marked unread.\n2. Reply to anything that needs a quick answer.\n3. Archive or mute the noisy groups.\n\nIn this demo I only have predefined answers, but this routine works well in the full app.",
    ],
  },
  {
    id: "draft",
    keywords: [
      "draft",
      "reply",
      "respond",
      "message",
      "write",
      "say",
    ],
    replies: [
      "Here is a friendly reply you can adapt:\n\n\"Thanks for reaching out! I saw your message and wanted to get back to you. Let me take a quick look and I'll follow up with the details shortly.\"\n\nWould you like it shorter, more formal, or more casual?",
      "Try this:\n\n\"Hi! Thanks for the update — that sounds good to me. I'll get back to you with a proper answer as soon as I can.\"\n\nTell me who you are replying to and the tone you want, and I can suggest another version.",
      "Here is a short, warm option:\n\n\"Hey! Great to hear from you. Give me a little time to check and I'll get right back to you.\"\n\nYou can also add something personal at the start to make it feel less generic.",
    ],
  },
  {
    id: "plan",
    keywords: [
      "plan",
      "schedule",
      "calendar",
      "organize",
      "organise",
      "my day",
      "routine",
    ],
    replies: [
      "Here is a simple plan for the day:\n\n• Morning: clear the three most important tasks.\n• Midday: answer messages and check in with your team.\n• Afternoon: deep work with notifications paused.\n• Evening: review what is left and set tomorrow's top priority.\n\nWant me to suggest a plan around a specific project?",
      "Let's keep it light and realistic:\n\n1. Pick one must-do task.\n2. Block 45 minutes for focused work.\n3. Take a short break, then handle messages in one batch.\n4. Finish with a quick review of what you completed.\n\nThis frontend demo can offer mock plans, not live calendar access.",
    ],
  },
  {
    id: "productivity",
    keywords: [
      "productivity",
      "productive",
      "focus",
      "procrastinate",
      "distraction",
      "tip",
    ],
    replies: [
      "A tip that works well for chat-heavy days: batch your messages. Turn off notifications for 45 minutes, do one focused task, then reply to everything in a single pass.",
      "Try the two-minute rule: if a task takes less than two minutes, do it now. For longer tasks, write the very next small step instead of the whole job. It makes starting much easier.",
      "Keep your conversation list calm: mute noisy groups, pin the chats that matter, and use search instead of scrolling when you need something specific.",
    ],
  },
  {
    id: "status",
    keywords: ["status", "update", "story"],
    replies: [
      "Status updates are a nice way to share a moment with your contacts. Tap Status in the sidebar, then use Add status to post a text or media update. You can see who viewed it from your status card.",
      "For a polished status update, keep it short and visual. One clear thought or photo is usually enough. Your contacts can view it from the Status page, and you can delete it whenever you like.",
    ],
  },
  {
    id: "group",
    keywords: ["group", "groups", "members", "admin"],
    replies: [
      "Groups are managed from the Groups item in the sidebar. You can create a group, add members, and open Group info to manage everyone. As the creator, you start as the first admin.",
      "To keep a group tidy: give it a clear name, add a short description, and only keep the people who need to be there. Admins can manage members from the group info panel.",
    ],
  },
  {
    id: "thanks",
    keywords: ["thanks", "thank you", "thx", "appreciate"],
    replies: [
      "You're welcome! Happy to help. 😊",
      "Anytime! Let me know if you want another draft, a plan, or a summary.",
    ],
  },
  {
    id: "bye",
    keywords: ["bye", "goodbye", "see you", "later"],
    replies: [
      "See you later! I'll be right here whenever you need a hand. 👋",
      "Bye for now! Your chat history stays saved on this device.",
    ],
  },
  {
    id: "joke",
    keywords: ["joke", "funny", "laugh"],
    replies: [
      "Why did the chat app go to therapy?\n\nIt had too many unresolved threads. 😄",
      "I told my keyboard a joke.\n\nIt did not react — I think it was out of characters. 😄",
    ],
  },
  {
    id: "greeting",
    keywords: [
      "hi",
      "hello",
      "hey",
      "morning",
      "afternoon",
      "evening",
    ],
    replies: [
      "Hello! 👋 What can I help you with today? I can draft replies, share a productivity tip, or help you plan your day.",
      "Hi there! I'm ready when you are. Ask me for a message draft, a quick plan, or a summary.",
    ],
  },
  {
    id: "help",
    keywords: [
      "help",
      "what can you do",
      "who are you",
      "what are you",
      "capabilities",
      "how do you work",
    ],
    replies: [
      "I'm Pulse AI, your assistant inside PulseChat. I can help with:\n\n• Drafting friendly replies\n• Summarizing conversations\n• Planning your day\n• Productivity tips\n• Group and status questions\n\nThis is a frontend demo, so my answers are predefined mock responses rather than live AI results.",
    ],
  },
];

// Used when no keyword rule matches. The reply rotates as the chat grows,
// which makes the demo feel less repetitive without any randomness.
export const FALLBACK_REPLIES = [
  "I hear you! In this demo I work best with questions about replies, summaries, plans, or productivity. Try one of the suggested prompts and I'll show you what I can do.",
  "That's an interesting one. This is a frontend-only demo, so my knowledge is limited to a set of predefined answers. Ask me to draft a message, summarize a chat, or plan your day.",
  "Good question! I cannot reach external services here, but I can still help with mock replies, quick plans, and message ideas. What would you like to try?",
  "I'm still learning in this demo. Try asking for a friendly reply, a daily plan, or a productivity tip — those are my favourite topics.",
];
