
import { daysAgo, minutesAgo } from "../utils/mockTime.js";

// Fictional demo conversations for the nine users in users.js.
// The dialogue is invented for PulseChat. It is inspired by public
// personalities, but it is not copied from real private messages or quotes.

const makeMessage = (
  id,
  chatId,
  senderId,
  text,
  createdAt,
  extra = {}
) => ({
  id,
  chatId,
  senderId,
  text,
  type: "text",
  createdAt,
  status: "read",
  reactions: [],
  replyToId: null,
  pinned: false,
  starred: false,
  edited: false,
  attachment: null,
  ...extra,
});

export const messages = [
  // -----------------------------------------
  // Chat 1: Narendra Modi (private)
  // Tone: Thoughtful civic-technology collaboration
  // -----------------------------------------

  makeMessage(
    "msg-1", "chat-1", "user-2",
    "Good morning, Parveg. I reviewed the digital literacy portal you shared. ☀️",
    daysAgo(1, 4, 30)
  ),
  makeMessage(
    "msg-2", "chat-1", "user-1",
    "Thank you! I tightened the navigation so first-time users can find lessons faster.",
    daysAgo(1, 4, 25),
    { edited: true }
  ),
  makeMessage(
    "msg-3", "chat-1", "user-1",
    "The mobile spacing still needs one small fix.",
    daysAgo(1, 4, 20)
  ),
  makeMessage(
    "msg-4", "chat-1", "user-2",
    "I will share it with the community team after your update.",
    daysAgo(1, 4, 15)
  ),
  makeMessage(
    "msg-8", "chat-1", "user-2",
    "The new layout looks great!",
    minutesAgo(5),
    {
      replyToId: "msg-3",
      reactions: [{ emoji: "🔥", userIds: ["user-1"] }],
      pinned: true,
      starred: true,
    }
  ),

  // -----------------------------------------
  // Chat 2: Rahul Gandhi (private)
  // Tone: Thoughtful, community-focused, respectful
  // -----------------------------------------

  makeMessage(
    "msg-5", "chat-2", "user-3",
    "Hello Parveg! I saw your note about the community coding workshop. 🙂",
    minutesAgo(95)
  ),
  makeMessage(
    "msg-6", "chat-2", "user-1",
    "Hi Rahul! Yes, we’re planning a free weekend session for first-time developers.",
    minutesAgo(90)
  ),
  makeMessage(
    "msg-7", "chat-2", "user-3",
    "That’s a wonderful idea. Could we invite students from nearby government schools?",
    minutesAgo(85)
  ),
  makeMessage(
    "msg-9", "chat-2", "user-1",
    "Absolutely. I can prepare a beginner-friendly React lesson and a small project.",
    minutesAgo(80)
  ),
  makeMessage(
    "msg-10", "chat-2", "user-3",
    "Count me in. Let’s make sure every student feels welcome and heard. 🙌",
    minutesAgo(75),
    {
      replyToId: "msg-9",
      reactions: [{ emoji: "🙌", userIds: ["user-1"] }],
      pinned: true,
      starred: true,
    }
  ),

  // -----------------------------------------
  // Chat 3: Civic Design Team (group)
  // Tone: Collaborative public-service design
  // -----------------------------------------

  makeMessage(
    "msg-16", "chat-3", "user-9",
    "Good morning. I read the proposal for the community cloud grants. 🌱",
    minutesAgo(70)
  ),
  makeMessage(
    "msg-17", "chat-3", "user-1",
    "Thanks! The application steps are much clearer now.",
    minutesAgo(65)
  ),
  makeMessage(
    "msg-18", "chat-3", "user-3",
    "I added a section on digital access for smaller towns.",
    minutesAgo(60)
  ),
  makeMessage(
    "msg-19", "chat-3", "user-3",
    "I will share the final draft after lunch.",
    minutesAgo(55),
    {
      replyToId: "msg-16",
      reactions: [{ emoji: "👍", userIds: ["user-1", "user-9"] }],
    }
  ),
  makeMessage(
    "msg-20", "chat-3", "user-3",
    "The community section looks especially welcoming. Great work, everyone! 👏",
    minutesAgo(50),
    {
      replyToId: "msg-19",
      reactions: [{ emoji: "👏", userIds: ["user-1", "user-9"] }],
      pinned: true,
    }
  ),

  // -----------------------------------------
  // Chat 4: Donald Trump (private)
  // Tone: Direct, media-focused feedback
  // -----------------------------------------

  makeMessage(
    "msg-21", "chat-4", "user-4",
    "Parveg, I saw the promo video for the community business summit. 🎬",
    minutesAgo(50)
  ),
  makeMessage(
    "msg-22", "chat-4", "user-1",
    "Thanks! I wanted it to feel energetic but still clear.",
    minutesAgo(45)
  ),
  makeMessage(
    "msg-23", "chat-4", "user-4",
    "Shared a video walkthrough: walkthrough.mp4",
    minutesAgo(35),
    {
      type: "video",
      attachment: {
        name: "walkthrough.mp4",
        size: "14.8 MB",
        bytes: 15518925,
        mimeType: "video/mp4",
        url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        thumbnail:
          "https://picsum.photos/seed/pulsechat-walkthrough/640/360",
      },
      reactions: [{ emoji: "🎬", userIds: ["user-1"] }],
      pinned: true,
    }
  ),
  makeMessage(
    "msg-24", "chat-4", "user-1",
    "Looks clean! The intro feels a little fast.",
    minutesAgo(30)
  ),
  makeMessage(
    "msg-25", "chat-4", "user-4",
    "Here’s the slower cut with captions. 🎞️",
    minutesAgo(20),
    {
      type: "video",
      replyToId: "msg-24",
      edited: true,
      attachment: {
        name: "walkthrough-v2.mp4",
        size: "12.2 MB",
        bytes: 12792627,
        mimeType: "video/mp4",
        url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        thumbnail:
          "https://picsum.photos/seed/pulsechat-walkthrough-final/640/360",
      },
    }
  ),

  // -----------------------------------------
  // Chat 5: Elon Musk (private)
  // Tone: Calm, curious, technology-focused
  // -----------------------------------------

  makeMessage(
    "msg-11", "chat-5", "user-5",
    "Hello Parveg. I read your notes on making AI tools easier to understand. 🙂",
    daysAgo(3, 5, 0)
  ),
  makeMessage(
    "msg-12", "chat-5", "user-1",
    "Thanks! I’ve been experimenting with clearer explanations and source previews.",
    daysAgo(3, 4, 55)
  ),
  makeMessage(
    "msg-13", "chat-5", "user-5",
    "That matters. People should be able to question a result before they rely on it.",
    daysAgo(3, 4, 50)
  ),
  makeMessage(
    "msg-14", "chat-5", "user-1",
    "Do you think AI assistants will replace traditional search?",
    minutesAgo(370),
    { replyToId: "msg-13" }
  ),
  makeMessage(
    "msg-15", "chat-5", "user-5",
    "They will work best alongside it — helping people explore, not narrowing their choices. 🌐",
    minutesAgo(360),
    {
      replyToId: "msg-14",
      reactions: [{ emoji: "🌐", userIds: ["user-1"] }],
      pinned: true,
    }
  ),

  // -----------------------------------------
  // Chat 6: AI & Future Tech (group)
  // Tone: Curious, technical, ambitious
  // -----------------------------------------

  makeMessage(
    "msg-26", "chat-6", "user-5",
    "Here’s the whiteboard sketch from today’s AI safety discussion. 🧠",
    minutesAgo(200),
    {
      type: "image",
      attachment: {
        name: "ai-safety-sketch.png",
        size: "2.4 MB",
        bytes: 2516582,
        mimeType: "image/png",
        url: "https://picsum.photos/seed/pulsechat-ai-board/1200/800",
      },
      reactions: [{ emoji: "💡", userIds: ["user-7", "user-8"] }],
      pinned: true,
    }
  ),
  makeMessage(
    "msg-27", "chat-6", "user-7",
    "The human-in-the-loop section is the part I’d keep closest to the product.",
    minutesAgo(190)
  ),
  makeMessage(
    "msg-28", "chat-6", "user-8",
    "I can turn the sketch into a cleaner diagram for the group notes.",
    minutesAgo(185)
  ),
  makeMessage(
    "msg-29", "chat-6", "user-8",
    "I’d also add a small feedback loop for developers using the API. 🔁",
    minutesAgo(180)
  ),
  makeMessage(
    "msg-30", "chat-6", "user-5",
    "Rough sketch of the feedback loop for next week. 🚀",
    minutesAgo(175),
    {
      type: "image",
      replyToId: "msg-29",
      reactions: [{ emoji: "🚀", userIds: ["user-1", "user-8"] }],
      attachment: {
        name: "feedback-loop.png",
        size: "860 KB",
        bytes: 880640,
        mimeType: "image/png",
        url: "https://picsum.photos/seed/pulsechat-feedback-loop/1200/800",
      },
    }
  ),

  // -----------------------------------------
  // Chat 7: Mark Zuckerberg (private)
  // Tone: Warm, social-product focused
  // -----------------------------------------

  makeMessage(
    "msg-31", "chat-7", "user-6",
    "Hi Parveg! The community profile mockup you sent is so thoughtful. ✨",
    daysAgo(2, 6, 0)
  ),
  makeMessage(
    "msg-32", "chat-7", "user-1",
    "I’m glad you liked it! I kept the typography soft and the groups easy to discover.",
    daysAgo(2, 5, 55)
  ),
  makeMessage(
    "msg-33", "chat-7", "user-6",
    "It feels personal, like a small neighbourhood noticeboard.",
    daysAgo(2, 5, 50),
    { replyToId: "msg-32" }
  ),
  makeMessage(
    "msg-34", "chat-7", "user-6",
    "Here’s the moodboard I made for the next visual. 🎨",
    daysAgo(2, 5, 45),
    {
      type: "image",
      reactions: [{ emoji: "😍", userIds: ["user-1"] }],
      attachment: {
        name: "community-moodboard.jpg",
        size: "1.9 MB",
        bytes: 1992294,
        mimeType: "image/jpeg",
        url: "https://picsum.photos/seed/pulsechat-tour-moodboard/1200/800",
      },
    }
  ),
  makeMessage(
    "msg-35", "chat-7", "user-1",
    "This is beautiful. I’ll use the warm palette in the next version. 💛",
    minutesAgo(300),
    { starred: true }
  ),

  // -----------------------------------------
  // Chat 8: Sundar Pichai (private)
  // Tone: Friendly community-project planning
  // -----------------------------------------

  makeMessage(
    "msg-36", "chat-8", "user-1",
    "Hey Sundar! I finished the first draft of the community learning page. 🌻",
    daysAgo(1, 6, 0),
    {
      type: "image",
      attachment: {
        name: "community-learning-page.jpg",
        size: "1.4 MB",
        bytes: 1468006,
        mimeType: "image/jpeg",
        url: "https://picsum.photos/seed/pulsechat-garden-flyer/1200/800",
      },
    }
  ),
  makeMessage(
    "msg-37", "chat-8", "user-7",
    "Can't wait to see it. Let me know if you need feedback.",
    daysAgo(1, 5, 40),
    { replyToId: "msg-36" }
  ),
  makeMessage(
    "msg-38", "chat-8", "user-1",
    "Just sent the image. I kept the colours warm and welcoming.",
    daysAgo(1, 5, 30)
  ),
  makeMessage(
    "msg-39", "chat-8", "user-7",
    "It looks wonderful. The sunflower illustration is a nice touch.",
    daysAgo(1, 5, 20)
  ),
  makeMessage(
    "msg-40", "chat-8", "user-7",
    "Could we add the volunteer sign-up link at the bottom? 🌱",
    minutesAgo(65),
    {
      replyToId: "msg-38",
      pinned: true,
    }
  ),

  // -----------------------------------------
  // Chat 11: Weekend Explorers (group)
  // Tone: Casual, outdoorsy, friendly
  // -----------------------------------------

  makeMessage(
    "msg-51", "chat-11", "user-6",
    "Anyone up for a sunrise hike this Saturday? 🌄",
    daysAgo(1, 9, 0)
  ),
  makeMessage(
    "msg-52", "chat-11", "user-8",
    "I’m in! I’ll bring my camera for the ridge view.",
    daysAgo(1, 8, 55),
    {
      replyToId: "msg-51",
      reactions: [{ emoji: "📸", userIds: ["user-1"] }],
    }
  ),
  makeMessage(
    "msg-53", "chat-11", "user-1",
    "Count me in too. Which trail are we thinking?",
    daysAgo(1, 8, 50)
  ),
  makeMessage(
    "msg-54", "chat-11", "user-7",
    "The bluebell trail is quiet early in the morning.",
    daysAgo(1, 8, 45),
    {
      type: "image",
      attachment: {
        name: "bluebell-trail.jpg",
        size: "2.1 MB",
        bytes: 2202009,
        mimeType: "image/jpeg",
        url: "https://picsum.photos/seed/pulsechat-bluebell/1200/800",
      },
    }
  ),
  makeMessage(
    "msg-55", "chat-11", "user-8",
    "Perfect. I’ll share the map and meeting point tonight. 🗺️",
    minutesAgo(90),
    {
      replyToId: "msg-54",
      reactions: [{ emoji: "👍", userIds: ["user-1", "user-6", "user-7"] }],
      pinned: true,
    }
  ),
];
