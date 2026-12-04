
import { daysAgo, minutesAgo } from "../utils/mockTime.js";

// Demo users: a mix of famous public figures and the signed-in demo account.
// Every account here is a fictional demo profile, not an official account.
// Portrait images come from Wikimedia Commons.

export const CURRENT_USER_ID = "user-1";

export const users = [
  {
    id: "user-1",
    name: "Parveg",
    username: "parveg",
    email: "parveg@example.com",
    avatar: "",
    about:
      "Frontend developer building friendly interfaces. Coffee, clean UI, and good conversations.",
    online: true,
    lastSeen: minutesAgo(0),
    isContact: true,
  },
  {
    id: "user-2",
    name: "Narendra Modi",
    username: "narendramodi",
    email: "modi@example.com",
    avatar:
      "https://upload.wikimedia.org/wikipedia/commons/6/66/Narendra_Modi_2021_%28cropped%29.jpg",
    about: "Prime Minister of India.",
    online: false,
    lastSeen: minutesAgo(30),
    isContact: true,
  },
  {
    id: "user-3",
    name: "Rahul Gandhi",
    username: "rahulgandhi",
    email: "rahul@example.com",
    avatar:
      "https://upload.wikimedia.org/wikipedia/commons/7/70/Rahul_Gandhi_%28portrait_crop%29.jpg",
    about: "Indian politician. Leader of the Opposition in Lok Sabha.",
    online: false,
    lastSeen: minutesAgo(25),
    isContact: true,
  },
  {
    id: "user-4",
    name: "Donald Trump",
    username: "realdonaldtrump",
    email: "trump@example.com",
    avatar:
      "https://upload.wikimedia.org/wikipedia/commons/5/56/Donald_Trump_official_portrait.jpg",
    about: "President of the United States.",
    online: true,
    lastSeen: minutesAgo(0),
    isContact: true,
  },
  {
    id: "user-5",
    name: "Elon Musk",
    username: "elonmusk",
    email: "elon@example.com",
    avatar:
      "https://upload.wikimedia.org/wikipedia/commons/3/34/Elon_Musk_Royal_Society_%28crop2%29.jpg",
    about: "Entrepreneur. Tesla, SpaceX, and space exploration.",
    online: true,
    lastSeen: minutesAgo(0),
    isContact: true,
  },
  {
    id: "user-6",
    name: "Mark Zuckerberg",
    username: "zuck",
    email: "mark@example.com",
    avatar:
      "https://upload.wikimedia.org/wikipedia/commons/1/18/Mark_Zuckerberg_F8_2019_Keynote_%2832830578717%29_%28cropped%29.jpg",
    about: "Founder and CEO of Meta. Building social technology.",
    online: false,
    lastSeen: minutesAgo(120),
    isContact: true,
  },
  {
    id: "user-7",
    name: "Sundar Pichai",
    username: "sundarpichai",
    email: "sundar@example.com",
    avatar:
      "https://upload.wikimedia.org/wikipedia/commons/c/c3/Sundar_Pichai_-_2023_%28cropped%29.jpg",
    about: "CEO of Google and Alphabet.",
    online: false,
    lastSeen: daysAgo(1),
    isContact: true,
  },
  {
    id: "user-8",
    name: "Satya Nadella",
    username: "satyanadella",
    email: "satya@example.com",
    avatar:
      "https://upload.wikimedia.org/wikipedia/commons/7/78/MS-Exec-Nadella-Satya-2017-08-31-22_%28cropped%29.jpg",
    about: "Chairman and CEO of Microsoft.",
    online: true,
    lastSeen: minutesAgo(0),
    isContact: true,
  },
  {
    id: "user-9",
    name: "Jeff Bezos",
    username: "jeffbezos",
    email: "jeff@example.com",
    avatar:
      "https://upload.wikimedia.org/wikipedia/commons/6/6c/Jeff_Bezos_at_Amazon_Spheres_Grand_Opening_in_Seattle_-_2018_%2839074799225%29_%28cropped%29.jpg",
    about: "Founder of Amazon and Blue Origin.",
    online: false,
    lastSeen: daysAgo(3),
    isContact: false,
  },
];

export const currentUser = users.find(
  (user) => user.id === CURRENT_USER_ID
);
