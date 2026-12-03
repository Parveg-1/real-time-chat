import { daysAgo, minutesAgo } from "../utils/mockTime.js";

// Mock users for the frontend-only phase.
// A real backend will replace this file with data from MongoDB later.
//
// Each user has:
// - id: a unique value used to connect users to chats and messages
// - isContact: whether the user is already in the current user's contacts
// - lastSeen: an ISO date string

// The signed-in user for the demo.
export const CURRENT_USER_ID = "user-1";

export const users = [
  {
    id: "user-1",
    name: "Parveg",
    username: "Parveg",
    email: "Parveg@example.com",
    avatar: "https://i.pravatar.cc/150?img=47",
    about: "Frontend developer. Coffee, clean UI, and good conversations.",
    online: true,
    lastSeen: minutesAgo(0),
    isContact: true,
  },
  {
    id: "user-2",
    name: "Daniel Lee",
    username: "daniel_lee",
    email: "daniel@example.com",
    avatar: "https://i.pravatar.cc/150?img=12",
    about: "Product designer who loves simple layouts and strong typography.",
    online: true,
    lastSeen: minutesAgo(0),
    isContact: true,
  },
  {
    id: "user-3",
    name: "Mia Chen",
    username: "mia_chen",
    email: "mia@example.com",
    avatar: "https://i.pravatar.cc/150?img=32",
    about: "UI designer, plant collector, and weekend baker.",
    online: false,
    lastSeen: minutesAgo(15),
    isContact: true,
  },
  {
    id: "user-4",
    name: "Omar Ali",
    username: "omar_ali",
    email: "omar@example.com",
    avatar: "https://i.pravatar.cc/150?img=13",
    about: "Project manager. I like clear plans and short meetings.",
    online: true,
    lastSeen: minutesAgo(0),
    isContact: true,
  },
  {
    id: "user-5",
    name: "Sofia Martinez",
    username: "sofia_m",
    email: "sofia@example.com",
    avatar: "https://i.pravatar.cc/150?img=45",
    about: "Brand designer. Color palettes are my happy place.",
    online: false,
    lastSeen: minutesAgo(120),
    isContact: true,
  },
  {
    id: "user-6",
    name: "Lucas Brown",
    username: "lucas_b",
    email: "lucas@example.com",
    avatar: "https://i.pravatar.cc/150?img=15",
    about: "Backend developer. APIs, coffee, and long walks.",
    online: false,
    lastSeen: daysAgo(1),
    isContact: true,
  },
  {
    id: "user-7",
    name: "Emma Wilson",
    username: "emma_w",
    email: "emma@example.com",
    avatar: "https://i.pravatar.cc/150?img=44",
    about: "Content writer and travel lover. Always planning the next trip.",
    online: true,
    lastSeen: minutesAgo(0),
    isContact: true,
  },
  {
    id: "user-8",
    name: "Noah Kim",
    username: "noah_k",
    email: "noah@example.com",
    avatar: "https://i.pravatar.cc/150?img=33",
    about: "QA engineer. I enjoy finding the small details that matter.",
    online: false,
    lastSeen: daysAgo(3),
    isContact: true,
  },
  {
    id: "user-9",
    name: "Priya Patel",
    username: "priya_p",
    email: "priya@example.com",
    avatar: "https://i.pravatar.cc/150?img=25",
    about: "Marketing lead who enjoys storytelling and good music.",
    online: true,
    lastSeen: minutesAgo(0),
    isContact: false,
  },
  {
    id: "user-10",
    name: "Liam Johnson",
    username: "liam_j",
    email: "liam@example.com",
    avatar: "https://i.pravatar.cc/150?img=11",
    about: "Photographer and video editor. Always carrying a camera.",
    online: false,
    lastSeen: minutesAgo(45),
    isContact: false,
  },
  {
    id: "user-11",
    name: "Hana Sato",
    username: "hana_s",
    email: "hana@example.com",
    avatar: "https://i.pravatar.cc/150?img=49",
    about: "Illustrator with a soft spot for bold colors and tiny details.",
    online: true,
    lastSeen: minutesAgo(0),
    isContact: false,
  },
  {
    id: "user-12",
    name: "Carlos Rivera",
    username: "carlos_r",
    email: "carlos@example.com",
    avatar: "https://i.pravatar.cc/150?img=14",
    about: "Data analyst. I turn messy numbers into useful stories.",
    online: false,
    lastSeen: daysAgo(2),
    isContact: false,
  },
];

// Find the current user once so other parts of the app can import it directly.
export const currentUser = users.find((user) => user.id === CURRENT_USER_ID);
