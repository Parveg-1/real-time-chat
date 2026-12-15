# Real-Time Chat Application — Frontend

A modern, responsive chat application frontend built with React, Vite, Tailwind CSS, React Router, and Zustand.

> **Scope:** Frontend only. No backend, database, JWT, or Socket.IO connection is implemented yet.
> Mock data and simulated real-time behavior are used so the interface can be explored and tested.

## At a Glance

| Item | Value |
|---|---|
| Project status | ✅ Frontend complete and tested |
| Backend | Not connected yet; the integration plan is in Section 29 |
| Demo email | `demo@chat.com` |
| Demo password | `123456` |
| Main routes | `/login`, `/register`, `/dashboard`, `/profile`, `/settings` |
| State management | Zustand |
| Styling | Tailwind CSS v4 with class-based dark mode |
| Automated tests | 56 Node store/utility tests + 42 Playwright browser tests |
| Build tool | Vite |

## Contents

**Getting started**

- [1. Project Introduction](#1-project-introduction)
- [2. Project Objectives](#2-project-objectives)
- [3. Features](#3-features)
- [4. Technology Stack](#4-technology-stack)
- [5. Prerequisites](#5-prerequisites)
- [6. Installation](#6-installation)
- [7. How to Run the Project](#7-how-to-run-the-project)
- [8. Folder Structure](#8-folder-structure)
- [9. Tailwind CSS Configuration](#9-tailwind-css-configuration)

**Components, routes, and state**

- [10. Common Reusable Components](#10-common-reusable-components)
- [11. Login and Registration Pages](#11-login-and-registration-pages)
- [12. Routing](#12-routing)
- [13. Mock Data](#13-mock-data)
- [14. Zustand Stores](#14-zustand-stores)
- [15. Dashboard Layout](#15-dashboard-layout)

**Feature guides**

- [16. Conversation List](#16-conversation-list)
- [17. Chat Header and Message Window](#17-chat-header-and-message-window)
- [18. Sending and Displaying Messages](#18-sending-and-displaying-messages)
- [19. Message Actions](#19-message-actions)
- [20. Search and Contact Management](#20-search-and-contact-management)
- [21. Group Chats](#21-group-chats)
- [22. Media Sharing](#22-media-sharing)
- [23. Notifications](#23-notifications)
- [24. Profile and Settings](#24-profile-and-settings)
- [25. Responsive Design](#25-responsive-design)
- [26. Testing](#26-testing)

**Project reference**

- [27. Development Status](#27-development-status)
- [28. Known Limitations](#28-known-limitations)
- [29. Future Backend Integration Plan](#29-future-backend-integration-plan)
- [30. Project Documentation](#30-project-documentation)
- [31. License](#31-license)

---

## 1. Project Introduction

This project is the frontend of a real-time chat application. It is designed to look and feel similar to modern messaging apps such as WhatsApp Web, Telegram, and Messenger, while keeping its own original visual style.

The main goal of this phase is to build a clean, responsive, beginner-friendly React frontend that is easy to understand and easy to connect to a real backend later.

---

## 2. Project Objectives

- Build a complete chat application frontend.
- Use simple JavaScript and React concepts.
- Keep the code beginner-friendly and well commented.
- Use Zustand for global state management.
- Use Tailwind CSS for styling.
- Keep mock data separate from UI components.
- Prepare the project for a future Node.js, Express, MongoDB, and Socket.IO backend.

---

## 3. Features

The completed frontend includes:

- Login and registration pages with mock authentication and validation.
- A protected three-column desktop dashboard.
- A conversation list with search, unread filters, group filters, pinned chats, and unread badges.
- Contact search, add/remove contacts, and starting new private chats.
- In-conversation message search with highlighted results.
- A chat window with message history, date separators, and read receipts.
- Sending, editing, deleting, replying to, forwarding, reacting to, and copying messages.
- Group chats with creation, member management, admin controls, group info, and leaving.
- Media sharing UI for images, videos, PDFs, and documents, including local previews.
- A shared media library with type filters and search.
- Notifications with a flyout, unread counters, tabs, mark-all-read, and message links.
- Profile and settings pages with editable profile data and persisted preferences.
- Light, dark, and system themes.
- Responsive layouts for phones, tablets, and desktop screens.
- Automated store, utility, and browser end-to-end tests.

The interface uses mock data and simulated replies. Real accounts, uploads, and multi-user synchronization require the future backend.

---

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| React | Builds the user interface with components. |
| Vite | Development server and production build tool. |
| JavaScript (.jsx/.js) | Main programming language. |
| Tailwind CSS | Utility-first CSS framework for styling. |
| React Router DOM | Page navigation and protected routes. |
| Zustand | Global state management with selectors and persistence. |
| Lucide React | Icon library. |
| React Hot Toast | Small success, error, and information messages. |
| React Hook Form | Form state management. |
| Zod | Form validation. |
| @hookform/resolvers | Connects Zod validation rules to React Hook Form. |
| date-fns | Date and time formatting. |
| emoji-picker-react | Lazy-loaded emoji picker. |
| Axios | Installed for the future API layer; no request is made yet. |
| Node test runner | Store and utility tests (`node --test`). |
| oxlint | Fast JavaScript linting. |
| Playwright | Temporary external end-to-end browser suite. |

No TypeScript and no Redux are used.

---

## 5. Prerequisites

Before running the project, install:

- [Node.js](https://nodejs.org/) version **20.19+** or **22.12+** (tested with Node 20.20.2)
- npm (comes with Node.js)

Check your versions:

```bash
node -v
npm -v
```

A modern browser such as Chrome, Edge, Firefox, or Safari is recommended. The automated browser suite is tested with Chromium only.

---

## 6. Installation

1. Move into the project folder:

```bash
cd real-time-chat-app
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the local URL printed in the terminal, usually `http://localhost:5173`.

### Demo account

The frontend uses one simulated account:

| Field | Value |
|---|---|
| Email | `demo@chat.com` |
| Password | `123456` |

Registration is also simulated. A newly registered account is not saved because there is no backend yet, so use the demo account to sign in.

---

## 7. How to Run the Project

### Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the Vite development server with hot reload. |
| `npm run build` | Creates an optimized production build in `dist/`. |
| `npm run preview` | Serves the production build locally. |
| `npm run lint` | Runs oxlint over the project. |
| `npm test` | Runs the Node store and utility tests. |
 
### Suggested walkthrough

After signing in with the demo account:

1. Open **Daniel Lee** to see the chat header, message history, replies, and read receipts.
2. Send a message ending in `?` to trigger the deterministic simulated reply.
3. Use the message action menu to reply, edit, delete, forward, copy, or react.
4. Open **Contacts** to search, add, remove, or message a person.
5. Open **Groups**, then create a group or manage an existing one.
6. Open **Media** to search shared photos, videos, and files.
7. Use the bell to read, clear, or open notifications.
8. Try **Profile** and **Settings**, then reload to confirm persistence.
9. Resize the browser or use device emulation to check the phone, tablet, and desktop layouts.

### Troubleshooting

| Problem | Solution |
|---|---|
| The development port is already in use | Run `npm run dev -- --port 5174` or stop the other process. |
| `/dashboard` redirects to `/login` | Sign in first. Protected routes intentionally redirect signed-out visitors. |
| A Vite command-lock error appears while starting the app | Stop the other Vite process for this project, or start with `--bypass-lock`. |
| A sent attachment preview disappears after reload | Expected: previews use local blob URLs and are not uploaded. |
| The theme does not change | Check the theme cards in Settings and the operating-system theme when using System. |
| Settings or login state look stale | Clear `pulsechat-auth` and `pulsechat-settings` from browser localStorage, then reload. |
| `npm test` fails with an unsupported environment | Use Node 20.19+ or 22.12+; the suite uses the built-in `node:test` runner. |

---

## 8. Folder Structure

```text
real-time-chat-app/
├── public/
│   ├── favicon.svg
│   └── images/                 # Optional static images
│
├── src/
│   ├── assets/
│   │   └── styles/
│   │       └── index.css       # Global Tailwind styles
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Avatar.jsx
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── Modal.jsx
│   │   │   └── ProtectedRoute.jsx  # Blocks pages until the user signs in
│   │   ├── layout/
│   │   │   ├── AccountLayout.jsx    # Shared shell for Profile and Settings
│   │   │   ├── AuthLayout.jsx       # Shared login/register branding layout
│   │   │   ├── DashboardLayout.jsx  # Responsive column layout
│   │   │   ├── Sidebar.jsx          # Navigation rail and mobile drawer
│   │   │   └── ThemeController.jsx  # Applies the saved light/dark theme
│   │   ├── chat/
│   │   │   ├── ConversationList.jsx    # Chat list with search and filters
│   │   │   ├── ConversationItem.jsx    # One conversation row
│   │   │   ├── ChatWindow.jsx          # Header, messages, composer area
│   │   │   ├── ChatHeader.jsx          # Conversation info and actions
│   │   │   ├── MessageList.jsx         # Scrollable message history
│   │   │   ├── MessageBubble.jsx       # One message with media and replies
│   │   │   ├── MessageSearchBar.jsx    # Search within the open conversation
│   │   │   ├── MessageComposer.jsx     # Text input, reply/edit bar, send button
│   │   │   ├── MessageActions.jsx      # Reply, react, copy, forward, edit, delete
│   │   │   ├── DeleteMessageModal.jsx  # Delete confirmation dialog
│   │   │   ├── ForwardMessageModal.jsx # Conversation picker for forwarding
│   │   │   ├── DateSeparator.jsx       # Date heading between message groups
│   │   │   └── ConversationDetails.jsx # Details column for private and group chats
│   │   ├── contacts/
│   │   │   ├── ContactsModal.jsx       # Search, add, remove, and message people
│   │   │   └── ContactRow.jsx          # One person in the contacts dialog
│   │   ├── groups/
│   │   │   ├── GroupsModal.jsx         # Group list, search, and create shortcut
│   │   │   ├── CreateGroupModal.jsx    # Group name, about, and member picker
│   │   │   └── GroupInfoModal.jsx      # Group members, admin actions, and leave
│   │   ├── media/
│   │   │   ├── AttachmentMenu.jsx      # Paperclip menu for photos, videos, and files
│   │   │   ├── AttachmentPreview.jsx   # Preview of a file before it is sent
│   │   │   ├── MediaViewerModal.jsx    # Larger image viewer
│   │   │   └── SharedMediaModal.jsx    # Search and browse all shared media
│   │   ├── notifications/
│   │   │   └── NotificationsPanel.jsx  # Notification flyout, tabs, and unread counts
│   │   └── settings/
│   │       └── ToggleSwitch.jsx        # Accessible on/off switch for preferences
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx       # Composes the dashboard layout
│   │   ├── Login.jsx
│   │   ├── Profile.jsx         # Profile preview and edit form
│   │   ├── Register.jsx
│   │   └── Settings.jsx        # Theme, notification, and privacy preferences
│   │
│   ├── data/
│   │   ├── users.js            # 12 mock users and the signed-in user
│   │   ├── chats.js            # 9 mock private and group conversations
│   │   ├── messages.js         # 37 mock messages across the conversations
│   │   └── notifications.js    # 6 seeded notifications with chat targets
│   │
│   ├── store/
│   │   ├── authStore.js        # Signed-in user, login, logout, profile updates
│   │   ├── chatStore.js        # Conversations, messages, and the active chat
│   │   ├── contactStore.js     # Contact list, add, and remove actions
│   │   ├── notificationStore.js # Notification list and read actions
│   │   └── settingsStore.js    # Persisted appearance, notification, and privacy settings
│   │
│   ├── services/               # Empty placeholder for future backend API files
│   │
│   ├── utils/
│   │   ├── chatUtils.js        # Chat sorting, timestamps, and participant lookup
│   │   ├── mediaUtils.js       # File size formatting, limits, and blob URLs
│   │   ├── mockTime.js         # Relative timestamp helpers for mock data
│   │   └── themeUtils.js       # Theme validation and dark-mode class helper
│   │
│   ├── App.jsx                 # Application route definitions
│   └── main.jsx                # React entry point, BrowserRouter, and Toaster
│
├── tests/
│   ├── setup.js                # Fake browser globals for Node tests
│   ├── utils.test.js           # Utility function tests
│   ├── stores.test.js          # Auth, contact, notification, and settings tests
│   └── chatStore.test.js       # Chat, group, message, and reaction tests
│
├── .gitignore
├── .oxlintrc.json
├── CONCEPTS_AND_SYNTAX.txt
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### What each folder is for

| Folder | Purpose |
|---|---|
| `public/` | Files served directly by the browser, such as the favicon and static images. |
| `src/assets/styles/` | Global CSS files. Tailwind is configured here. |
| `src/components/common/` | Small reusable UI pieces used across many pages. |
| `src/components/layout/` | Components that control the overall page layout. |
| `src/components/chat/` | Components that belong to the chat experience. |
| `src/components/contacts/` | Contact search and contact management components. |
| `src/components/groups/` | Group creation, group list, member management, and group info. |
| `src/components/media/` | Attachment picking, media previews, the image viewer, and shared media. |
| `src/components/notifications/` | The notification flyout, tabs, unread badges, and notification rows. |
| `src/components/settings/` | Reusable controls for the settings page, such as the toggle switch. |
| `src/pages/` | Page-level components rendered by React Router. |
| `src/store/` | Zustand stores that hold shared application state. |
| `src/data/` | Mock data kept separate from UI components. |
| `src/services/` | Empty placeholder for future API and backend connection code. |
| `src/utils/` | Small helper functions used by multiple files. |
| `tests/` | Node test helpers and store/utility test files. |

All frontend features, responsive behavior, and automated tests are implemented. `CONCEPTS_AND_SYNTAX.txt` contains the matching learning notes.

### Architecture at a glance

```text
src/data/        mock users, chats, messages, and notifications
       ↓
src/store/       Zustand stores own shared state and actions
       ↓
src/components/  UI reads values with selectors and calls actions
       ↓
src/pages/       routes compose pages from components
       ↓
src/App.jsx      protected and public route definitions
```

A user action, such as sending a message, follows this path:

```text
MessageComposer
    → useChatStore.sendMessage()
    → chats and messages arrays update
    → ConversationList and MessageList re-render
    → a timer may call receiveMessage()
    → notification and typing state update
```

Mock data never imports components. Stores never render UI. Components stay small because shared behavior lives in `src/store/` and reusable helpers live in `src/utils/`.

---

## 9. Tailwind CSS Configuration

Tailwind CSS is configured using the official Vite plugin.

Files involved:

- `vite.config.js` — adds the `@tailwindcss/vite` plugin.
- `src/assets/styles/index.css` — imports Tailwind and defines global styles.

Tailwind is imported with:

```css
@import "tailwindcss";
```

Class-based dark mode is enabled with:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

This means adding the `dark` class to the `<html>` element will activate dark mode styles. `ThemeController` applies the saved light, dark, or system preference when the app starts and when Settings changes it.

---

## 10. Common Reusable Components

These components live in `src/components/common/` and are used across many pages.

| Component | File | Purpose |
|---|---|---|
| Button | `Button.jsx` | Reusable button with variants, sizes, and a loading state. |
| Input | `Input.jsx` | Labeled input with optional icon, error text, helper text, and right-side content. |
| Modal | `Modal.jsx` | Accessible popup dialog that closes with Escape, the backdrop, or the close button. |
| Avatar | `Avatar.jsx` | Profile image with initials fallback and an optional online status dot. |
| Loader | `Loader.jsx` | Spinner that can be small, medium, large, or full screen. |

### Button props

```jsx
<Button variant="primary" size="md" loading={false}>
  Send Message
</Button>
```

| Prop | Default | Description |
|---|---|---|
| `variant` | `"primary"` | `primary`, `secondary`, `outline`, `danger`, or `ghost`. |
| `size` | `"md"` | `sm`, `md`, or `lg`. |
| `loading` | `false` | Shows a spinner and disables the button. |
| `disabled` | `false` | Prevents clicking. |
| `fullWidth` | `false` | Makes the button fill its container. |
| `type` | `"button"` | Normal HTML button type. |
| `className` | `""` | Extra Tailwind classes. |

### Input props

```jsx
<Input
  label="Email"
  type="email"
  placeholder="you@example.com"
  error="Please enter a valid email."
  icon={Mail}
/>
```

| Prop | Default | Description |
|---|---|---|
| `label` | none | Text shown above the input. |
| `type` | `"text"` | Input type such as `text`, `email`, or `password`. |
| `error` | `""` | Red error message shown below the input. |
| `helperText` | `""` | Gray hint shown below the input. |
| `icon` | none | Optional icon component shown on the left. |
| `endAdornment` | none | Optional content on the right, such as a show/hide password button. |

The Input component uses `forwardRef`, so React Hook Form can connect its `register()` function directly to the real input element.

### Modal props

```jsx
<Modal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  title="Example Modal"
>
  Modal content
</Modal>
```

The modal also locks page scrolling while it is open and restores scrolling when it closes.

### Avatar props

```jsx
<Avatar name="Ayesha Khan" size="md" online showStatus />
```

If the image URL is missing or broken, the avatar shows the user's initials instead.

### Loader props

```jsx
<Loader size="md" text="Loading messages..." />
```

Set `fullScreen={true}` to show a loading overlay across the whole page.

> `src/App.jsx` defines the application routes. The `/dashboard` route is protected and renders the real dashboard layout.

---

## 11. Login and Registration Pages

The authentication pages are in:

- `src/pages/Login.jsx`
- `src/pages/Register.jsx`

They share the same visual layout through:

- `src/components/layout/AuthLayout.jsx`

### Login page

The login form includes:

- Email input
- Password input
- Show/hide password button
- Remember me checkbox
- Forgot password button
- Login button with loading state
- Link to the registration page
- Validation errors
- Mock authentication error message

**Demo account for testing:**

```text
Email: demo@chat.com
Password: 123456
```

Any other email or password shows an error message. The check is simulated and now lives in the auth store (`src/store/authStore.js`).

If "Remember me" is checked, the email is saved in `localStorage`. The next time the page loads, the email field is filled automatically.

### Registration page

The registration form includes:

- Full name
- Username
- Email
- Password
- Confirm password
- Show/hide buttons for both password fields
- Terms and conditions checkbox
- Create account button with loading state
- Link back to the login page
- Validation errors

The registration is simulated. It always succeeds after a short delay, unless the email or username is one of the reserved mock values:

- `demo@chat.com` is treated as an existing email.
- `demo` is treated as an existing username.

These checks show how server-side errors will appear later.

### Form validation

Forms use:

- **React Hook Form** to manage inputs and submission state.
- **Zod** to describe validation rules.
- **@hookform/resolvers** to connect Zod rules to React Hook Form.

Example validation rule:

```js
email: z.string().min(1, "Email is required.").email("Enter a valid email address."),
```

### Loading and error states

- `isSubmitting` from React Hook Form shows the loading state on the submit button.
- Field errors appear under the matching input.
- Mock authentication errors appear in a red alert box.
- Success and information messages use React Hot Toast.

### Navigation between authentication pages

React Router is now configured. The links between Login and Register use React Router's `<Link>` component, so the page changes without a full browser reload.

After a successful mock login, the user is taken to `/dashboard`. After a successful mock registration, the user is taken to `/login`.

---

## 12. Routing

React Router DOM handles navigation without reloading the whole page.

### Router setup

`src/main.jsx` wraps the app in `BrowserRouter`:

```jsx
import { BrowserRouter } from "react-router-dom";

<BrowserRouter>
  <App />
</BrowserRouter>
```

### Routes

`src/App.jsx` defines the routes:

| URL | Page | Notes |
|---|---|---|
| `/` | Redirect | Sends the user to `/login`. |
| `/login` | `Login.jsx` | Login form. |
| `/register` | `Register.jsx` | Registration form. |
| `/dashboard` | `Dashboard.jsx` | Protected chat dashboard. |
| `/profile` | `Profile.jsx` | Protected profile preview and edit form. |
| `/settings` | `Settings.jsx` | Protected appearance, notification, and privacy settings. |
| `*` | Redirect | Unknown URLs go to `/login`. |

Example route:

```jsx
<Route path="/login" element={<Login />} />
```

### Navigation

- `Link` is used for clickable links:

```jsx
<Link to="/register">Create one</Link>
```

- `useNavigate` is used after form submission:

```jsx
const navigate = useNavigate();
navigate("/dashboard");
```

- `Navigate` is used for redirects:

```jsx
<Route path="/" element={<Navigate to="/login" replace />} />
```

### Protected routes

`src/components/common/ProtectedRoute.jsx` checks the auth store before showing a page:

```jsx
function ProtectedRoute({ children }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
```

The dashboard, profile, and settings routes are wrapped with it:

```jsx
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

### Routing notes

- All public, protected, and redirect routes are implemented. The details panel shows conversation information.
- There is no nested settings route; `/profile` and `/settings` are separate top-level pages.
- Signed-in users can still open `/login` and `/register`. They are not redirected automatically.

---

## 13. Mock Data

Mock data lives in `src/data/` and is kept completely separate from the UI components. This makes it easy to replace with real API calls later.

### Overview

| File | What it contains |
|---|---|
| `src/data/users.js` | 12 mock users and the signed-in demo user. |
| `src/data/chats.js` | 9 conversations: private chats and group chats. |
| `src/data/messages.js` | 37 messages across the conversations. |
| `src/utils/mockTime.js` | Helpers that create realistic relative timestamps. |

### Users

Each user has an `id`, `name`, `username`, `email`, `avatar`, `about`, `online`, `lastSeen`, and `isContact`.

```js
{
  id: "user-1",
  name: "Ayesha Khan",
  username: "ayesha_k",
  avatar: "https://i.pravatar.cc/150?img=47",
  online: true,
  isContact: true,
}
```

The signed-in demo user is exported separately:

```js
export const CURRENT_USER_ID = "user-1";
export const currentUser = users.find((user) => user.id === CURRENT_USER_ID);
```

- 8 users are in the contacts list. The signed-in user is not shown in their own contact list, so 7 contacts are displayed.
- 4 users are not contacts yet. They appear under **Find people** and can be added from the contacts dialog.
- `isContact` seeds the contact store once. Later additions and removals live in `contactStore.js`.

### Conversations

Every conversation includes:

- `id` — a unique value such as `chat-1`.
- `type` — `"private"` or `"group"`.
- `participantIds` — the users in the conversation.
- `name` and `avatar` — display details for the chat list.
- `lastMessage`, `lastMessageSenderId`, `lastMessageTime`, `lastMessageType` — the preview shown in the chat list.
- `unreadCount` — number of unread messages.
- `muted` and `pinned` — simple conversation preferences.
- `adminIds` — group admins (group chats only).

There are 7 private chats and 2 group chats:

- **Design Team** — a 5-member group with 2 admins.
- **Weekend Trip** — a 5-member group with 1 admin.

`chat-9` intentionally has **no messages**. It is used to test the empty conversation state.

### Messages

Every message includes:

- `id`, `chatId`, and `senderId` — identity and relationships.
- `text` — the message text or a caption.
- `type` — `"text"`, `"image"`, `"video"`, or `"file"`.
- `createdAt` — an ISO timestamp string.
- `status` — `"sent"`, `"delivered"`, or `"read"`.
- `reactions` — a list of emoji reactions with user IDs.
- `replyToId` — the message being replied to, or `null`.
- `pinned`, `starred`, `edited` — message action flags.
- `forwarded` — `true` when a message was copied from another conversation. The mock data omits it, so it defaults to `false`.
- `attachment` — file details for media messages, or `null`.

The mock messages cover:

| Feature | Included |
|---|---|
| Text messages | ✅ |
| Image messages | ✅ |
| Video messages | ✅ |
| Document and PDF files | ✅ |
| Emoji reactions | ✅ |
| Reply-to-message | ✅ |
| Pinned messages | ✅ |
| Starred messages | ✅ |
| Edited messages | ✅ |
| Sent / delivered / read states | ✅ |

### How the data connects

The files are linked by IDs:

```text
users.id  ←  chats.participantIds
users.id  ←  messages.senderId
chats.id  ←  messages.chatId
messages.id  ←  messages.replyToId
```

For example, `msg-1` has `chatId: "chat-1"` and `senderId: "user-2"`, so it belongs to the Daniel Lee conversation and was sent by Daniel Lee.

### Timestamps

Mock timestamps are generated relative to the current time with `src/utils/mockTime.js`:

```js
export function minutesAgo(minutes) {
  return new Date(MOCK_NOW - minutes * 60 * 1000).toISOString();
}

export function daysAgo(days, hours = 0, minutes = 0) {
  return minutesAgo(days * 24 * 60 + hours * 60 + minutes);
}
```

`MOCK_NOW` is captured once, so every chat and message uses the same starting point. This keeps the conversation previews and message times synchronized.

### Data validation

The mock data was checked with a small Node script. The checks confirmed:

- 12 users, 9 chats, and 37 messages.
- No duplicate IDs.
- Every participant, sender, admin, and reply target exists.
- Every chat includes the current user.
- Each chat preview matches its newest message.
- All message types and statuses are valid.
- Every media message has an attachment.

### Data limitations

- Data is stored in JavaScript files, not a database.
- Data resets when the page reloads.
- New messages live in Zustand state during the frontend phase. Edits, deletes, forwards, reactions, contacts, groups, and member changes only last until the page reloads.
- The data will later be replaced by API responses.

---

## 14. Zustand Stores

Zustand holds shared application state in small, focused stores. Components read only what they need, and actions update the store.

### Store files

| File | Purpose |
|---|---|
| `src/store/authStore.js` | Signed-in user, login, logout, and profile updates. |
| `src/store/chatStore.js` | Conversations, messages, and the active conversation. |
| `src/store/contactStore.js` | The mutable contact list and add/remove actions. |
| `src/store/notificationStore.js` | Notification list and read/clear actions. |
| `src/store/settingsStore.js` | Persisted appearance, notification, and privacy preferences. |

### Creating a store

```js
import { create } from "zustand";

export const useChatStore = create((set) => ({
  chats: [],
  activeChatId: null,

  selectChat: (chatId) => set({ activeChatId: chatId }),
}));
```

- `create()` builds the store.
- `set()` updates state.
- State and actions live together in one object.

### Reading state with selectors

Components use a selector to subscribe to one piece of state:

```jsx
const activeChatId = useChatStore((state) => state.activeChatId);
const selectChat = useChatStore((state) => state.selectChat);
```

Selectors keep components from re-rendering when unrelated state changes. For example, the login page does not re-render when a chat is selected.

### Auth store

`src/store/authStore.js` holds:

```js
{
  user: null,
  isAuthenticated: false,
  error: "",
  login: async (email, password) => { ... },
  logout: () => { ... },
  updateProfile: (changes) => { ... },
  clearError: () => { ... },
}
```

The login page calls the store action instead of checking the demo account itself:

```js
const login = useAuthStore((state) => state.login);

async function onSubmit(values) {
  const result = await login(values.email, values.password);

  if (!result.success) return;

  navigate("/dashboard", { replace: true });
}
```

The auth store updates `user` and `isAuthenticated`. The router uses that value in `ProtectedRoute` to decide whether the dashboard can be shown.

### Persisting the login

`authStore` uses Zustand's `persist` middleware:

```js
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set) => ({ ... }),
    {
      name: "pulsechat-auth",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
```

- `name` is the key used in `localStorage`.
- `partialize` chooses which fields are saved.
- Refreshing the browser keeps the user signed in.
- Logging out clears the saved state.

`settingsStore` uses the same `persist` middleware under the key `pulsechat-settings`. Only preference values are saved, not action functions, so the chosen theme and toggles survive a reload.

### Chat store

`src/store/chatStore.js` starts with the mock data and now includes the actions used by the chat UI:

```js
export const useChatStore = create((set, get) => ({
  chats: initialChats,
  messages: initialMessages,
  activeChatId: null,
  highlightedMessageId: null,
  typingByChatId: {},
  replyingToMessageId: null,
  editingMessageId: null,

  selectChat: (chatId) => { ... },
  startChatWithUser: (userId, currentUserId) => { ... },
  closeChat: () => set({ activeChatId: null }),
  markChatAsRead: (chatId) => { ... },
  highlightMessage: (messageId) => { ... },
  clearHighlight: () => { ... },
  startReply: (messageId) => { ... },
  startEdit: (messageId) => { ... },
  cancelComposerAction: () => { ... },
  sendMessage: (chatId, text, senderId, replyToId, attachment) => { ... },
  receiveMessage: (chatId, senderId, text) => { ... },
  editMessage: (messageId, text, senderId) => { ... },
  deleteMessage: (messageId, senderId) => { ... },
  forwardMessage: (messageId, targetChatId, senderId) => { ... },
  toggleReaction: (messageId, emoji, userId) => { ... },
  setTyping: (chatId, userId) => { ... },
  clearTyping: (chatId) => { ... },
  createGroup: ({ name, about, participantIds, currentUserId }) => { ... },
  addGroupMember: (chatId, userId, currentUserId) => { ... },
  removeGroupMember: (chatId, userId, currentUserId) => { ... },
  leaveGroup: (chatId, currentUserId) => { ... },
}));
```

Because the data lives in the store, the conversation list and message window update automatically when an action changes state. Contact management is kept in its own small store so chat data and contact data can change independently.

### Contact store

`src/store/contactStore.js` starts from the mock `isContact` flags and removes the signed-in user from the list:

```js
const initialContactIds = users
  .filter((user) => user.isContact && user.id !== CURRENT_USER_ID)
  .map((user) => user.id);

export const useContactStore = create((set, get) => ({
  contactIds: initialContactIds,

  addContact: (userId) => { ... },
  removeContact: (userId) => { ... },
}));
```

- Adding or removing a contact only changes `contactIds`.
- Existing conversations are never deleted when a contact is removed.
- Two users can still chat after one is removed from the contact list.
- Contact changes reset when the page reloads because there is no database yet.

### Protected route flow

```text
User submits login form
        ↓
authStore.login()
        ↓
user + isAuthenticated updated
        ↓
navigate("/dashboard")
        ↓
ProtectedRoute checks isAuthenticated
        ↓
Dashboard is shown
```

If `isAuthenticated` is false, `ProtectedRoute` redirects to `/login`.

### Why Zustand instead of Redux

- Less setup and no providers.
- The store is a plain hook.
- Components stay small because state logic lives in `src/store/`.
- Selectors prevent unnecessary re-renders.

---

## 15. Dashboard Layout

The dashboard shell provides the responsive columns that the chat panels fill.

### Files

| File | Purpose |
|---|---|
| `src/pages/Dashboard.jsx` | Composes the layout with the three panels. |
| `src/components/layout/DashboardLayout.jsx` | Controls the columns, breakpoints, and mobile drawer. |
| `src/components/layout/Sidebar.jsx` | Navigation rail with user info and logout. |
| `src/components/chat/ConversationList.jsx` | Real left panel with search and filters. |
| `src/components/chat/ChatWindow.jsx` | Real center panel with header, messages, and composer area. |
| `src/components/chat/ConversationDetails.jsx` | Real right panel for private and group details. |
| `src/components/groups/GroupInfoModal.jsx` | Group details and member management on any screen size. |
| `src/components/media/SharedMediaModal.jsx` | Shared media library opened from the sidebar. |
| `src/components/notifications/NotificationsPanel.jsx` | Notification flyout opened from the sidebar bell or the mobile top bar. |

### Layout columns

```text
┌──────┬──────────────────┬───────────────────────────┬──────────────┐
│ Nav  │ Conversation list│ Chat window                │ Details      │
│ rail │                  │                            │ panel        │
└──────┴──────────────────┴───────────────────────────┴──────────────┘
```

- **Navigation rail** — chats, contacts, groups, media, notifications, profile, settings, and logout.
- **Conversation list** — the left column for chat previews and search.
- **Chat window** — the flexible middle column for messages and the composer.
- **Details panel** — an extra column on very wide screens for contact or group information.

### Responsive behavior

| Screen size | What is shown |
|---|---|
| Mobile (`< md`, below 768px) | One panel at a time: the conversation list first, then the selected chat with a back button. The top bar has the menu and notification bell while the list is open. |
| Tablet (`md`, 768px and up) | Conversation list + chat window. Navigation stays in the top bar menu. |
| Desktop (`lg`, 1024px and up) | Navigation rail + conversation list + chat window. |
| Wide desktop (`xl`, 1280px and up) | Navigation rail + conversation list + chat window + details panel. |

On a phone, `DashboardLayout` reads `activeChatId` and switches panels:

```jsx
const activeChatId = useChatStore((state) => state.activeChatId);

<section className={activeChatId ? "hidden md:flex" : "flex"}>
  {conversationList}
</section>

<section className={activeChatId ? "flex" : "hidden md:flex"}>
  {chatWindow}
</section>
```

`ChatHeader` shows a back arrow below the `md` breakpoint. It calls an `onBack` handler from `ChatWindow`, which closes the in-conversation search and then calls `closeChat()` to clear the selection, bringing the conversation list back.

### Passing panels as props

`DashboardLayout` does not know what the panels contain. It receives them as props:

```jsx
<DashboardLayout
  conversationList={<ConversationList onOpenContacts={openContacts} />}
  chatWindow={<ChatWindow onOpenGroupInfo={openGroupInfo} />}
  detailsPanel={<ConversationDetails onManageGroup={openGroupInfo} />}
  onOpenContacts={openContacts}
  onOpenGroups={openGroups}
  onOpenMedia={openMedia}
/>
```

This keeps the layout separate from the chat features. The chat and details placeholders were replaced without changing the layout structure.

### Sidebar behavior

The sidebar has two modes:

- **Collapsed rail** — icons only, used on desktop to save space.
- **Expanded drawer** — icons and labels, used inside the mobile slide-over.

```jsx
<Sidebar />                    {/* Desktop icon rail */}
<Sidebar expanded onClose={closeMobileMenu} />  {/* Mobile drawer */}
```

The signed-in user comes from the auth store:

```jsx
const user = useAuthStore((state) => state.user);
```

The bottom of the sidebar shows the user's avatar, name, username, and a logout button.

The Contacts item opens the contacts dialog, the Groups item opens the groups dialog, the Media item opens the shared media library, and the Notifications item opens the notification flyout with an unread badge. Profile and Settings open their own protected pages and close the mobile drawer first.

### Mobile navigation drawer

On small screens, the menu button opens a drawer:

```jsx
{mobileMenuOpen && (
  <div className="fixed inset-0 z-50 flex lg:hidden">
    <button
      type="button"
      onClick={closeMobileMenu}
      className="absolute inset-0 bg-slate-950/60"
      aria-label="Close navigation"
    />
    <div className="relative h-full">
      <Sidebar expanded onNavigate={closeMobileMenu} onClose={closeMobileMenu} />
    </div>
  </div>
)}
```

- The dark overlay closes the drawer when clicked.
- The drawer only exists while `mobileMenuOpen` is `true`.
- Selecting a navigation item also closes it.
- `aria-label` keeps the icon-only buttons accessible.

### Full-height layout

The shell uses:

```jsx
<div className="flex h-dvh overflow-hidden">
```

- `h-dvh` fills the dynamic viewport height, which works better on mobile browsers than `100vh`.
- `overflow-hidden` prevents the whole page from scrolling.
- Each panel scrolls independently with `overflow-y-auto` later.

The middle area uses `min-h-0` and `flex-1` so columns can shrink correctly inside the flex layout.

### Panel status

- The conversation list is interactive and shows the mock conversations.
- The chat window shows the selected conversation.
- The message composer sends text messages and one local attachment.
- The new conversation button opens the contacts dialog.
- The new group button and the Groups navigation item open group tools.
- The Contacts navigation item opens the contacts dialog.
- Message search is available from the chat header.
- The attachment button opens the photo, video, and document picker.
- The Media navigation item opens the shared media library.
- The Notifications navigation item and the mobile/tablet bell open the notification flyout.
- The Profile and Settings items open the account pages.
- The details panel shows private contact information or group members and admins.

---

## 16. Conversation List

The left column shows the mock conversations from the chat store.

### Files

| File | Purpose |
|---|---|
| `src/components/chat/ConversationList.jsx` | Header, search, filters, sorting, and the list container. |
| `src/components/chat/ConversationItem.jsx` | One conversation row. |
| `src/utils/chatUtils.js` | Timestamp formatting, sorting, and participant helpers. |
| `src/store/chatStore.js` | Added `markChatAsRead` and updated `selectChat`. |

### What each row shows

- Avatar with an online dot for private chats.
- Conversation name.
- Pin icon for pinned chats.
- Muted icon for muted chats.
- Last message time.
- Last message preview with an icon for image, video, or file messages.
- A "You:" prefix when the signed-in user sent the last message.
- Unread count badge.
- A highlighted background when the row is selected.

### Sorting

Conversations are sorted with `sortChats()`:

```js
export function sortChats(chats) {
  return [...chats].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;

    const timeA = a.lastMessageTime ? new Date(a.lastMessageTime).getTime() : 0;
    const timeB = b.lastMessageTime ? new Date(b.lastMessageTime).getTime() : 0;

    return timeB - timeA;
  });
}
```

The rules are:

1. Pinned conversations first.
2. Newest activity next.
3. Conversations without messages last.

`chat-9` (Noah Kim) intentionally has no messages, so it appears at the bottom.

### Search and filters

The list includes:

- A search input that matches conversation names and last message text.
- **All**, **Unread**, and **Groups** filter tabs.
- A clear button inside the search input.
- A "Show all conversations" button when a filter hides everything.

The search here is limited to the conversation list. Contact search, message search, and starting new chats are handled by the contacts dialog and the chat header, documented in section 20. The **New group** button in the header opens the create-group dialog, documented in section 21.

### Selecting a conversation

Clicking a row calls `selectChat(chatId)` from the store:

```js
selectChat: (chatId) => {
  set({
    activeChatId: chatId,
    highlightedMessageId: null,
    replyingToMessageId: null,
    editingMessageId: null,
  });
  get().markChatAsRead(chatId);
},
```

This:

- Stores the active conversation ID.
- Clears that conversation's unread badge.
- Highlights the selected row.

The chat window uses `activeChatId` to show the selected conversation.

### Time formatting

`formatChatTime()` uses `date-fns`:

| When | Example |
|---|---|
| Today | `2:35 PM` |
| Yesterday | `Yesterday` |
| Earlier this week | `Mon` |
| Older | `Mar 4` |

Invalid or empty timestamps return an empty string, so the row stays clean.

### Empty states

The list shows a helpful message when nothing matches:

- No search results → shows the search term.
- No unread chats → "You are all caught up."
- No group chats → "No group conversations yet."
- No chats at all → "No conversations yet."

### Store usage

The component selects only what it needs:

```jsx
const chats = useChatStore((state) => state.chats);
const activeChatId = useChatStore((state) => state.activeChatId);
const selectChat = useChatStore((state) => state.selectChat);
```

The signed-in user ID comes from the auth store for the online dot and "You:" preview.

### Testing

| Check | Result |
|---|---|
| Pinned chats appear first | ✅ |
| Newest conversations are sorted correctly | ✅ |
| Chat without messages appears last | ✅ |
| Unread badge clears after selection | ✅ |
| Active row stays highlighted | ✅ |
| Search filters by name and preview | ✅ |
| Unread and group filters work | ✅ |
| Empty-state message appears | ✅ |

---

## 17. Chat Header and Message Window

Selecting a conversation now opens a real chat window with its header and message history.

### Files

| File | Purpose |
|---|---|
| `src/components/chat/ChatWindow.jsx` | Combines the header, message list, and composer area. |
| `src/components/chat/ChatHeader.jsx` | Conversation avatar, title, status, and actions. |
| `src/components/chat/MessageList.jsx` | Scrollable message history with date groups. |
| `src/components/chat/MessageBubble.jsx` | One message, including replies, media, and reactions. |
| `src/components/chat/DateSeparator.jsx` | "Today", "Yesterday", or date heading. |
| `src/utils/chatUtils.js` | Message time, date labels, grouping, and sender lookup. |

### Chat window behavior

- If no conversation is selected, it shows a "Select a conversation" empty state.
- If a conversation is selected, it shows the header, messages, and composer area.
- If the conversation has no messages (for example, `chat-9`), it shows a friendly empty state.
- The window fills the available column height and scrolls independently.

### Chat header

The header shows:

- Conversation avatar.
- Conversation name.
- **Online** status for a private chat when the other user is online.
- **Last seen …** for an offline private user.
- **N member(s)** for group chats.
- Quick action buttons for search, voice call, video call, and details.

The search button opens the in-conversation message search bar. For a group, the details button opens the group info dialog. For a private chat, only the wide-screen details panel shows contact information, so the button shows a short toast. Calls are outside the frontend demo.

### Message list

Messages are filtered from the store by `chatId` and sorted from oldest to newest:

```js
const chatMessages = useMemo(() => {
  return allMessages
    .filter((message) => message.chatId === chat.id)
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
}, [allMessages, chat.id]);
```

The list then:

1. Groups messages by date.
2. Adds a date heading before each group.
3. Renders one bubble per message.
4. Scrolls to the newest message when the chat changes.

### Date separators

The heading is:

- **Today**
- **Yesterday**
- **Monday, Mar 4** for the current year
- **Mar 4, 2025** for older years

### Message bubbles

Own messages:

- Aligned to the right.
- Indigo background with white text.
- Show a sent, delivered, or read tick.

Other people's messages:

- Aligned to the left.
- White bubble in light mode, dark slate in dark mode.
- Show the sender's avatar at the start of a message run.

Group chats also show the sender's name above the first message in each run.

### Replies

When a message is a reply, the bubble shows a small quoted preview:

```jsx
{replyMessage && <ReplyPreview message={replyMessage} isOwn={isOwn} />}
```

The original message is found with a `Map`:

```js
const messagesById = useMemo(
  () => new Map(chatMessages.map((message) => [message.id, message])),
  [chatMessages]
);
```

### Media attachments

| Type | Display |
|---|---|
| Image | Rounded image with a caption. Clicking it opens the larger image viewer. |
| Video | Video player with controls and a poster image. |
| File | File card with name, size, and download link. |

Shared files are also collected in the media library described in section 22.

### Reactions and message flags

Each bubble can display:

- Emoji reactions with counts.
- A pin icon for pinned messages.
- A star icon for starred messages.
- An `(edited)` label.
- Sent / delivered / read ticks.

Reactions chips are clickable: selecting one adds the current user’s reaction, and selecting the same chip again removes it. Pins and stars are still display-only.

### Scrolling

`MessageList` uses a ref and an effect:

```jsx
const bottomRef = useRef(null);

useEffect(() => {
  bottomRef.current?.scrollIntoView({ block: "end" });
}, [chat.id, chatMessages.length]);
```

This keeps the newest message visible when the conversation changes or a new message is added.

### Composer area

The footer now contains the real message composer. It is documented in section 18.

### Testing

| Check | Result |
|---|---|
| Selecting a chat opens its header and messages | ✅ |
| Private chats show online or last seen status | ✅ |
| Groups show the member count | ✅ |
| Messages are filtered by conversation | ✅ |
| Messages are grouped by date | ✅ |
| Date labels show Today / Yesterday / older dates | ✅ |
| Own and other messages align correctly | ✅ |
| Reply previews resolve the original message | ✅ |
| Images, videos, and files render | ✅ |
| Reactions, flags, and ticks render | ✅ |
| Empty conversation shows its empty state | ✅ |
| No selected chat shows the "Select a conversation" state | ✅ |

---

## 18. Sending and Displaying Messages

The composer at the bottom of the chat window now sends text messages into the Zustand store. New messages appear immediately, update the conversation preview, and trigger a short simulated reply.

### Files

| File | Purpose |
|---|---|
| `src/components/chat/MessageComposer.jsx` | Textarea, emoji picker, attachment button, and send button. |
| `src/store/chatStore.js` | Added `sendMessage`, `receiveMessage`, `setTyping`, and `clearTyping`. |
| `src/components/chat/ChatHeader.jsx` | Shows the simulated “typing…” status. |
| `src/components/chat/ChatWindow.jsx` | Renders the composer below the message list. |

### Sending a message

The composer calls the store action with the active chat, the text, the signed-in user, the reply target, and an optional attachment:

```js
sendMessage(chat.id, text, currentUserId, replyId, attachment);
```

The store trims the text, ignores messages that have neither text nor an attachment, creates a message object, and appends it to the message list:

```js
const newMessage = createMessage({
  chatId,
  senderId,
  text: trimmedText,
  status: "sent",
  replyToId: validReplyId,
  attachment,
});

set((state) => ({
  messages: [...state.messages, newMessage],
  chats: state.chats.map((item) =>
    item.id === chatId ? withUpdatedPreview(item, newMessage) : item
  ),
}));
```

Because the message list reads from the store, the new bubble appears without a page refresh.

### Conversation preview updates

Sending a message also updates the matching chat:

- `lastMessage`
- `lastMessageSenderId`
- `lastMessageTime`
- `lastMessageType`

The conversation list then re-sorts, so the newest conversation moves to the top unless it is pinned.

### Composer controls

| Control | Behavior |
|---|---|
| Textarea | Type a message. It grows up to 140px, then scrolls. |
| Enter | Sends the message, or saves an edit. |
| Shift + Enter | Adds a new line. |
| Escape | Cancels the current reply or edit. |
| Emoji button | Opens the emoji picker. |
| Emoji picker | Inserts the selected emoji into the text. |
| Attachment button | Opens the photo, video, and document picker. It is disabled during editing. |
| Send button | Sends the message and is disabled when the input has no text and no attachment. |
| Send button while editing | Shows a check icon and saves the edit. |
| Reply / edit bar | Shows the quoted message with a close button. |

When the composer is in reply mode it passes `replyingToMessage.id` as the fourth argument to `sendMessage` and the staged file as the fifth. In edit mode it calls `editMessage` instead, and the send icon changes to a check mark. `ChatWindow` keys the composer by `${activeChat.id}-${editingMessageId ?? "compose"}`, so switching chats or starting an edit resets the draft and releases any unsent file preview cleanly.

The emoji picker is loaded only when it is opened, which keeps the first page load smaller.

### Simulated real-time behavior

After a message is sent, the app simulates a reply:

1. After about 0.7 seconds, the other participant is marked as typing.
2. The chat header shows “Daniel is typing…”.
3. After about 2.6 seconds, a mock reply is added.
4. The typing status is cleared.
5. The user’s earlier messages in that chat are marked as read.

```js
const typingTimer = setTimeout(() => {
  get().setTyping(chat.id, replyUserId);
}, 700);

const replyTimer = setTimeout(() => {
  get().receiveMessage(chat.id, replyUserId, makeReplyText(userText));
}, 2600);
```

A new message cancels the previous timers for that chat, so quick messages do not create a pile of replies.

### Unread counts

- If the conversation is open, the reply is marked as read and the badge stays at zero.
- If the user switched to another conversation, the reply increases that chat’s unread badge.
- The conversation preview updates in both cases.

### Testing

| Check | Result |
|---|---|
| Empty messages are ignored | ✅ |
| Text is trimmed before sending | ✅ |
| New message appears in the store | ✅ |
| Conversation preview updates | ✅ |
| Conversation re-sorts by newest activity | ✅ |
| Send button disables for empty input | ✅ |
| Enter sends and Shift + Enter adds a line | ✅ |
| Emoji picker inserts an emoji | ✅ |
| Typing status appears before the mock reply | ✅ |
| Mock reply clears the typing status | ✅ |
| Open conversation keeps zero unread | ✅ |
| Inactive conversation gains an unread badge | ✅ |
| Own messages become read after the reply | ✅ |

---

## 19. Message Actions

Each message now has a three-dot menu with reply, copy, forward, edit, and delete actions. Emoji reactions can be added both from the menu and from the reaction chips under a bubble.

### Files

| File | Purpose |
|---|---|
| `src/components/chat/MessageActions.jsx` | Three-dot menu, quick reactions, and action wiring. |
| `src/components/chat/DeleteMessageModal.jsx` | Confirmation dialog before a message is removed. |
| `src/components/chat/ForwardMessageModal.jsx` | Conversation picker for forwarding a message. |
| `src/components/chat/MessageBubble.jsx` | Shows the action menu, the “Forwarded” label, and clickable reaction chips. |
| `src/components/chat/MessageComposer.jsx` | Reply and edit modes with a context bar above the textarea. |
| `src/store/chatStore.js` | Added `startReply`, `startEdit`, `cancelComposerAction`, `editMessage`, `deleteMessage`, `forwardMessage`, and `toggleReaction`. |

### Available actions

| Action | Availability | Behavior |
|---|---|---|
| React | Every message | Adds or removes one of six quick emoji reactions. |
| Reply | Every message | Opens reply mode and quotes the message above the composer. |
| Copy text | Every message | Copies the message text (or a media label) to the clipboard. |
| Forward | Every message | Copies the message into another conversation. |
| Edit | Own text messages only | Loads the text into the composer and shows `(edited)` after saving. |
| Delete | Own messages only | Asks for confirmation, then removes the message. |

A user has one reaction per message. Picking a different emoji replaces the previous one, and clicking an active chip removes it. The nested store update removes the user from every reaction first, then adds them to the chosen emoji:

```js
const withoutUser = message.reactions
  .map((reaction) => ({
    ...reaction,
    userIds: reaction.userIds.filter((id) => id !== userId),
  }))
  .filter((reaction) => reaction.userIds.length > 0);
```

### Reply and edit modes

The store keeps two mutually exclusive ids: `replyingToMessageId` and `editingMessageId`. Starting a reply clears edit mode, and starting an edit clears reply mode. Opening another conversation or cancelling the bar clears both.

`editMessage` checks ownership before changing anything:

```js
const existing = get().messages.find((message) => message.id === messageId);

if (!trimmedText || !existing || existing.senderId !== senderId) return null;
```

Deleting also enforces ownership, removes the message, and rebuilds the conversation preview from the newest remaining message. If the deleted message was being replied to or edited, that composer mode closes too.

### Forwarding

`forwardMessage` clones the source message into the target conversation. It copies the text, type, and attachment, marks the copy with `forwarded: true`, and leaves the original untouched. The picker hides the currently open conversation so the message cannot be duplicated in place.

### Confirmation and clipboard

Delete uses the reusable `Modal` for confirmation. The forward picker also uses `Modal`. Copy uses the Clipboard API and shows a success or error toast:

```js
await navigator.clipboard.writeText(message.text || getMessagePreviewText(message));
```

### Testing

| Check | Result |
|---|---|
| Action menu opens, closes on outside click, and closes on Escape | ✅ |
| Quick reactions add a reaction | ✅ |
| Clicking an active reaction removes it | ✅ |
| Choosing a different emoji replaces the user’s reaction | ✅ |
| Reply stores `replyToId` and clears reply mode after sending | ✅ |
| Edit is shown only for the user’s own text messages | ✅ |
| Editing sets the `edited` flag and refreshes the preview | ✅ |
| The user cannot edit or delete another user’s message | ✅ |
| Delete asks for confirmation | ✅ |
| Delete refreshes the conversation preview | ✅ |
| Forward copies media attachments and marks the copy as forwarded | ✅ |
| Forwarding excludes the current conversation | ✅ |
| Copy writes the message text to the clipboard | ✅ |

---

## 20. Search and Contact Management

Search now covers two areas: messages inside the open conversation, and people in the contacts dialog. The contacts dialog also handles adding, removing, and starting private chats.

### Files

| File | Purpose |
|---|---|
| `src/components/chat/MessageSearchBar.jsx` | Searches messages in the active conversation and selects a result. |
| `src/components/chat/ChatHeader.jsx` | Opens and closes the message search bar. |
| `src/components/chat/MessageList.jsx` | Scrolls to the highlighted search result. |
| `src/components/chat/MessageBubble.jsx` | Shows a temporary highlight around the selected message. |
| `src/components/contacts/ContactsModal.jsx` | Search, contact groups, and add/remove/message actions. |
| `src/components/contacts/ContactRow.jsx` | One person row inside the contacts dialog. |
| `src/components/chat/ConversationList.jsx` | The new conversation button opens the contacts dialog. |
| `src/components/layout/Sidebar.jsx` | The Contacts navigation item opens the contacts dialog. |
| `src/store/contactStore.js` | Stores the contact list with `addContact` and `removeContact`. |
| `src/store/chatStore.js` | Added `startChatWithUser`, `highlightMessage`, and `clearHighlight`. |

### Searching messages

The search button in the chat header toggles `MessageSearchBar` below the header. The bar:

- Filters only the messages in the open conversation.
- Matches message text and attachment names.
- Ignores capital letters with `toLowerCase()`.
- Sorts matches from newest to oldest.
- Shows the sender, preview text, and time.
- Selects the newest match when Enter is pressed.
- Closes with Escape or the X button.

Selecting a result stores its id in `highlightedMessageId`:

```js
const results = messages
  .filter((message) => message.chatId === chat.id)
  .filter(
    (message) =>
      (message.text ?? "").toLowerCase().includes(search) ||
      (message.attachment?.name ?? "").toLowerCase().includes(search)
  )
  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
```

`MessageList` finds the bubble and scrolls it into view:

```js
document
  .getElementById(`message-${highlightedMessageId}`)
  ?.scrollIntoView({ behavior: "smooth", block: "center" });
```

The bubble gets a soft amber ring while it is highlighted. Opening another conversation or closing the search clears the highlight.

### Opening the contacts dialog

The dialog can be opened from two places:

- The **Contacts** item in the sidebar.
- The **new conversation** button in the conversation list header.

On mobile, choosing Contacts also closes the navigation drawer before the dialog appears.

The dialog is loaded with `React.lazy` only when it is first opened, so its code stays out of the first page bundle:

```jsx
const ContactsModal = lazy(
  () => import("../components/contacts/ContactsModal")
);

{contactsOpen && (
  <Suspense fallback={null}>
    <ContactsModal isOpen onClose={() => setContactsOpen(false)} />
  </Suspense>
)}
```

### Contact management

The dialog lists people in two groups:

| Group | Contents |
|---|---|
| **My contacts** | People already in `contactIds`. |
| **Find people** | People who are not contacts yet. |

The search field matches a person by name, username, or email. Each row has two actions:

- **Message** — opens the existing private chat, or creates a new one.
- **Add** / **Remove** — updates the contact list and shows a toast.

Messaging someone who is not a contact adds them automatically. Removing a contact does not delete the conversation or its messages.

### Starting a private chat

`startChatWithUser` reuses an existing private conversation when one exists:

```js
const existingChat = get().chats.find(
  (chat) =>
    chat.type === "private" &&
    chat.participantIds.includes(userId) &&
    chat.participantIds.includes(currentUserId)
);
```

If there is no conversation, the store creates one from the user's mock details and adds it to the list. New conversations start with an empty message list, so the existing empty state is shown:

```js
const newChat = createPrivateChat(user, currentUserId);

set((state) => ({
  chats: [newChat, ...state.chats],
}));

get().selectChat(newChat.id);
```

Starting the same chat again reuses the one that was created, so duplicate private conversations are not added.

### Testing

| Check | Result |
|---|---|
| Header search opens and closes the message search bar | ✅ |
| Message search matches text and attachment names | ✅ |
| Message search shows a count and empty state | ✅ |
| Enter selects the newest search result | ✅ |
| Selecting a result highlights and scrolls to the bubble | ✅ |
| Switching chats clears the highlight | ✅ |
| Sidebar Contacts opens the dialog | ✅ |
| New conversation button opens the dialog | ✅ |
| Contact search matches name, username, and email | ✅ |
| Adding a contact updates the list | ✅ |
| Removing a contact keeps existing conversations | ✅ |
| Messaging an existing contact opens the old chat | ✅ |
| Messaging a new person creates one private chat | ✅ |
| Starting the same chat twice does not create duplicates | ✅ |

---

## 21. Group Chats

Group chats build on the existing chat experience. A group uses the same message list, composer, and conversation list as a private chat, but it also has members, admins, a group avatar, and group tools.

### Files

| File | Purpose |
|---|---|
| `src/components/groups/CreateGroupModal.jsx` | Group name, optional about text, and a contact picker. |
| `src/components/groups/GroupsModal.jsx` | Searchable list of the user's groups with a create shortcut. |
| `src/components/groups/GroupInfoModal.jsx` | Group summary, member list, admin controls, and leave confirmation. |
| `src/components/chat/ConversationDetails.jsx` | Right-hand details column for private chats and groups. |
| `src/components/chat/ConversationList.jsx` | Added the **New group** header button. |
| `src/components/chat/ChatHeader.jsx` | The details button opens group info for group chats. |
| `src/components/chat/ChatWindow.jsx` | Passes the group info callback to the header. |
| `src/components/layout/Sidebar.jsx` | The Groups navigation item opens the groups dialog. |
| `src/components/layout/DashboardLayout.jsx` | Passes `onOpenGroups` to both sidebar versions. |
| `src/pages/Dashboard.jsx` | Owns the group dialog state and lazy-loads the group modals. |
| `src/store/chatStore.js` | Added `createGroup`, `addGroupMember`, `removeGroupMember`, and `leaveGroup`. |
| `src/store/contactStore.js` | Supplies the contacts used when creating a group or adding members. |

### Ways to open group tools

| Starting point | What opens |
|---|---|
| **Groups** in the sidebar | `GroupsModal` |
| **New group** button in the conversation list header | `CreateGroupModal` |
| **Create group** button inside `GroupsModal` | `CreateGroupModal` |
| Details button in the header of an open group | `GroupInfoModal` |
| **Manage group** in the wide-screen details panel | `GroupInfoModal` |

The group dialogs are lazy-loaded from `Dashboard.jsx`, so their code is only downloaded when they are first opened:

```jsx
const GroupsModal = lazy(() => import("../components/groups/GroupsModal"));
const CreateGroupModal = lazy(
  () => import("../components/groups/CreateGroupModal")
);
const GroupInfoModal = lazy(
  () => import("../components/groups/GroupInfoModal")
);
```

### Creating a group

The create dialog asks for:

- A group name (required, up to 60 characters).
- An optional about line (up to 200 characters).
- At least one contact.

Only contacts can be selected when a group is first created. The signed-in user is added automatically and becomes the first admin:

```js
const newGroup = createGroupChat({
  name: trimmedName,
  about: about.trim(),
  participantIds: [currentUserId, ...uniqueMemberIds],
  currentUserId,
});
```

`createGroup` also:

- Rejects an empty name.
- Removes duplicate member IDs.
- Ignores IDs that do not belong to a real mock user.
- Never adds the current user twice.
- Rejects a group with no other members.
- Generates a `ui-avatars.com` avatar from the group name.

The new group is placed at the top of the conversation list and selected immediately, so the empty conversation state is ready for its first message.

### The groups dialog

`GroupsModal` lists only conversations whose type is `"group"`. The list is sorted with the same `sortChats()` helper as the main conversation list, so pinned and recently active groups stay on top. Each row shows:

- The group avatar and name.
- An unread badge when needed.
- The member count.
- The latest message preview.

The search field matches the group name or the group's about text. Selecting a group opens it and closes the dialog.

### Group info and admins

`GroupInfoModal` shows the group avatar, name, member count, about text, and member list. A member is marked **Admin** when their ID is in `adminIds`.

Admins can:

- Add a contact who is not already in the group.
- Remove another member.
- Leave the group.

Non-admins see the same member list without the add and remove controls. The store enforces these rules too, so a hidden button is not the only protection:

```js
if (
  !chat ||
  chat.type !== "group" ||
  !chat.adminIds.includes(currentUserId) ||
  chat.participantIds.includes(userId) ||
  !users.some((user) => user.id === userId)
) {
  return false;
}
```

The current user cannot remove themselves through member management. Leaving is handled by its own action instead.

### Leaving a group

Leave group uses a short confirmation step so it cannot happen with one accidental click. Confirming calls `leaveGroup`, which:

- Removes the conversation from the user's chat list.
- Removes that conversation's messages.
- Clears typing state for the chat.
- Clears the active chat, search highlight, reply, and edit state when the group being left was open.
- Cancels any pending simulated reply for that chat.

```js
set((state) => {
  const leavingActiveChat = state.activeChatId === chatId;

  return {
    chats: state.chats.filter((item) => item.id !== chatId),
    messages: state.messages.filter((message) => message.chatId !== chatId),
    typingByChatId: withoutTyping(state.typingByChatId, chatId),
    activeChatId: leavingActiveChat ? null : state.activeChatId,
    // ...
  };
});
```

Leaving a group that is not open keeps the current conversation selected.

### Group messages

Sending messages in a group uses the same `sendMessage` action as a private chat. Group bubbles also show the sender's name above the first message in a run, which makes a busy group easier to read. The conversation preview and unread badge update the same way as before.

### Details panel

On wide screens, `ConversationDetails` replaces the old placeholder panel. For a private chat it shows the other person's avatar, username, online or last-seen status, and about text. For a group it shows the member list and admin badges, plus a **Manage group** button that opens `GroupInfoModal`.

### Testing

| Check | Result |
|---|---|
| Sidebar Groups opens the groups dialog | ✅ |
| New group button opens the create-group dialog | ✅ |
| Create-group search and contact selection work | ✅ |
| A group needs a name and at least one other member | ✅ |
| Duplicate and invalid member IDs are filtered out | ✅ |
| The creator becomes the first admin | ✅ |
| A new group gets a generated avatar | ✅ |
| A new group is added to the list and selected | ✅ |
| Group search matches the name and about text | ✅ |
| Selecting a group opens the conversation | ✅ |
| Group info shows all members and admin badges | ✅ |
| Admins can add contacts to the group | ✅ |
| Admins can remove other members | ✅ |
| Non-admins do not see add/remove controls | ✅ |
| A user cannot remove themselves through member management | ✅ |
| Leave asks for confirmation first | ✅ |
| Leaving removes the group and its messages | ✅ |
| Leaving an open group clears the active conversation | ✅ |
| Leaving a different group keeps the active conversation | ✅ |
| Group details panel opens group info | ✅ |
| Group messages show sender names | ✅ |

---

## 22. Media Sharing

The media sharing interface lets you attach photos, videos, and documents to a message, preview them before sending, open them in a larger view, and browse them later from the shared media library.

This is still a frontend-only step. Files are not uploaded anywhere. The browser creates a temporary **blob URL** with `URL.createObjectURL(file)` so the chosen file can be displayed immediately.

### Files

| File | Purpose |
|---|---|
| `src/utils/mediaUtils.js` | Size limit, accepted file types, size formatting, and blob URL helpers. |
| `src/components/media/AttachmentMenu.jsx` | Paperclip button with photo, video, and document options. |
| `src/components/media/AttachmentPreview.jsx` | Preview of the file waiting to be sent. |
| `src/components/media/MediaViewerModal.jsx` | Larger view and download link for a shared image. |
| `src/components/media/SharedMediaModal.jsx` | Searchable library of every shared photo, video, and file. |
| `src/components/chat/MessageComposer.jsx` | File selection, drag and drop, caption, and send flow. |
| `src/components/chat/MessageBubble.jsx` | Renders image, video, and file attachments. |
| `src/components/chat/MessageList.jsx` | Owns the image viewer state. |
| `src/store/chatStore.js` | Stores attachments and derives the message type. |
| `src/components/layout/Sidebar.jsx` | The Media item opens the shared media library. |
| `src/pages/Dashboard.jsx` | Owns the media dialog state and lazy-loads `SharedMediaModal`. |

### Choosing a file

The paperclip opens a small menu with three options:

| Option | Accepts |
|---|---|
| Photo | `image/*` |
| Video | `video/*` |
| Document | PDF, Word, text, spreadsheet, presentation, and zip files |

One hidden file input is reused for all three options. Resetting `input.value` before opening the picker allows the same file to be chosen twice in a row.

```js
input.value = "";
input.accept = option.accept;
input.click();
```

### Validation and preview

`mediaUtils.js` keeps the shared rules in one place:

```js
export const MAX_ATTACHMENT_BYTES = 20 * 1024 * 1024; // 20 MB
```

- Files larger than 20 MB are rejected with an error toast.
- Only one attachment can be staged at a time.
- Dropping several files keeps the first one and shows a short notice.
- A staged file shows a thumbnail for images, or an icon for videos and documents.
- Removing the staged file revokes its temporary blob URL.

The composer also accepts drag and drop. A depth counter avoids flickering while the pointer moves between child elements.

### Sending an attachment

The staged attachment is passed as the fifth argument to `sendMessage`:

```js
sendMessage(
  chat.id,
  text,
  currentUserId,
  replyingToMessage?.id ?? null,
  attachment
);
```

A message can now be attachment-only, caption-only, or both. The store accepts it when it has text **or** an attachment:

```js
if ((!trimmedText && !attachment) || !senderId) return null;
```

`createMessage` derives the message type from the file's MIME type:

```js
function getMessageType(attachment) {
  if (!attachment) return "text";
  if (attachment.mimeType?.startsWith("image/")) return "image";
  if (attachment.mimeType?.startsWith("video/")) return "video";
  return "file";
}
```

The conversation preview uses the caption when there is one. Otherwise it shows `Photo`, `Video`, or the file name.

### Blob URL cleanup

Temporary URLs must be released when they will never be used, but **not** when a sent message still needs them.

- The composer keeps the staged attachment in a ref.
- Replacing or removing a staged file revokes the old blob URL.
- When the composer unmounts, it revokes any attachment that is still staged.
- After a successful send, the ref is cleared before the staged state is reset, so the sent message keeps its URL.

`releaseAttachment` only revokes URLs that start with `blob:`. Mock images from Unsplash and generated avatars are left alone.

The composer is keyed by the active chat, so switching conversations unmounts it and cleans up an unsent preview. Attaching a file is disabled while editing an existing text message.

### Displaying attachments

| Type | Rendering |
|---|---|
| Image | Rounded image. Clicking it opens `MediaViewerModal`. |
| Video | Native video player with controls and a poster when available. |
| File | File card with name, size, download link, and document icon. |

`MessageList` owns the selected image:

```jsx
const [viewerMessage, setViewerMessage] = useState(null);

<MessageBubble onViewImage={setViewerMessage} />
```

The viewer shows a larger version with a download link.

### Shared media library

The **Media** item in the sidebar opens `SharedMediaModal`. It is lazy-loaded from `Dashboard.jsx` like the other large dialogs.

The library:

- Collects every message that has an attachment, newest first.
- Shows photos, videos, and files in a grid.
- Filters by **All**, **Photos**, **Videos**, or **Files**, with counts on each tab.
- Searches the file name, conversation name, and caption.
- Shows a friendly empty state when nothing matches.

Selecting an item opens its conversation and highlights the source message. The order matters because `selectChat` clears any previous highlight:

```js
selectChat(item.chat.id);
highlightMessage(item.message.id);
```

### Testing

| Check | Result |
|---|---|
| Paperclip menu offers photo, video, and document options | ✅ |
| The same file can be chosen twice | ✅ |
| Files larger than 20 MB are rejected | ✅ |
| Image, video, and file previews render before sending | ✅ |
| Removing a staged file revokes its blob URL | ✅ |
| Switching chats discards an unsent attachment | ✅ |
| Drag and drop stages the first dropped file | ✅ |
| An attachment can be sent without text | ✅ |
| A caption can be sent with an attachment | ✅ |
| Message type is derived from the MIME type | ✅ |
| Conversation preview shows the caption, photo, video, or file name | ✅ |
| Images open in the larger viewer | ✅ |
| Videos play with controls | ✅ |
| Files show a download link | ✅ |
| Sidebar Media opens the shared media library | ✅ |
| Media filters and counts are correct | ✅ |
| Media search matches file, chat, and caption | ✅ |
| Selecting a media item opens and highlights its message | ✅ |

---

## 23. Notifications

The notification centre provides a dropdown/flyout, unread counters, tabs, and links back to the related conversation and message. Notifications are stored in their own Zustand store, separate from chats and contacts.

This is still a frontend-only step. Notifications are seeded from mock data and created by simulated replies. They are not saved to a database and reset on reload.

### Files

| File | Purpose |
|---|---|
| `src/data/notifications.js` | Six seeded notifications with types, actors, chat targets, and read flags. |
| `src/store/notificationStore.js` | Notification list plus add, read, and clear actions. |
| `src/components/notifications/NotificationsPanel.jsx` | Flyout with All/Unread tabs, counts, rows, and empty states. |
| `src/store/chatStore.js` | Creates notifications for inactive chats and marks chat notifications read. |
| `src/utils/chatUtils.js` | Added `formatRelativeTime` for notification timestamps. |
| `src/components/layout/Sidebar.jsx` | Bell nav item with an unread badge. |
| `src/components/layout/DashboardLayout.jsx` | Mobile/tablet top-bar bell with the same badge. |
| `src/pages/Dashboard.jsx` | Owns the panel open state and lazy-loads `NotificationsPanel`. |

### Notification shape

Every notification is a small object:

```js
{
  id: "notif-1",
  type: "message",          // message, group, media, contact, or system
  title: "Daniel Lee",
  body: "The new layout looks great!",
  actorId: "user-2",        // person who caused it, or null
  chatId: "chat-1",         // conversation to open, or null
  messageId: "msg-8",       // message to highlight, or null
  createdAt: "2026-01-01T10:00:00.000Z",
  read: false,
}
```

`chatId` and `messageId` are optional. System and contact notices have no conversation target, so selecting them only marks them read.

### Store actions

`notificationStore.js` keeps the actions small and specific:

| Action | Effect |
|---|---|
| `addNotification` | Adds a new unread notification at the top. Ignores duplicate message ids. |
| `markAsRead` | Marks one notification read. |
| `markAllAsRead` | Marks every notification read. |
| `markChatNotificationsAsRead` | Marks one conversation's notifications read. |
| `clearRead` | Removes notifications that are already read. |
| `removeChatNotifications` | Removes every notification for one conversation. |

The list is capped at 40 items so the panel stays short. New ids are built from `Date.now()` and a counter:

```js
id: `notif-local-${Date.now()}-${notificationCounter}`
```

### Unread counts

Unread counts are not stored separately. They are derived from the list:

```js
const unreadCount = useNotificationStore(
  (state) => state.notifications.filter((item) => !item.read).length
);
```

The sidebar badge, the mobile top-bar badge, and the panel header all use the same derived value. This avoids a second source of truth that could drift out of sync.

### Panel behavior

`NotificationsPanel` is rendered once from `Dashboard.jsx` and only mounted while it is open:

```jsx
{notificationsOpen && (
  <Suspense fallback={null}>
    <NotificationsPanel onClose={() => setNotificationsOpen(false)} />
  </Suspense>
)}
```

The panel:

- Has **All** and **Unread** tabs with live counts.
- Shows a colored dot on unread rows.
- Uses relative timestamps such as "5 minutes ago".
- Shows a type icon on each row: message, group, media, contact, or system.
- Has **Mark all as read** and **Clear read** actions.
- Closes on Escape, on the backdrop, or on the X button.
- Stops the page behind it from scrolling while open.
- Shows a friendly empty state for both tabs.
- Uses a near-full-screen card on mobile and a flyout beside the rail on desktop.
- Falls back to a neutral state if a notification points at a conversation that no longer exists.

### Opening the target

Selecting a notification marks it read, opens its conversation, and highlights the related message:

```js
function handleSelect(notification) {
  markAsRead(notification.id);

  const targetChat = chats.find((chat) => chat.id === notification.chatId);

  if (targetChat) {
    selectChat(targetChat.id);

    if (notification.messageId) {
      highlightMessage(notification.messageId);
    }
  }

  onClose();
}
```

`selectChat` clears `highlightedMessageId`, so `highlightMessage` must be called second. This is the same ordering used by the shared media library.

### Chat store integration

Notifications react to normal chat actions:

- `selectChat` calls `markChatNotificationsAsRead(chatId)` so opening a chat clears its bell items.
- `receiveMessage` creates a notification when the message arrives in a chat that is not currently open.
- Muted chats still get an unread message count, but they do not create a bell notification.
- Group replies use `type: "group"`, the group name as the title, and `Sender: message` as the body.
- `leaveGroup` calls `removeChatNotifications(chatId)` so stale group notifications disappear with the group.

### Testing

| Check | Result |
|---|---|
| Seeded data starts with four unread notifications | ✅ |
| `markAsRead` updates one item and the count | ✅ |
| `markChatNotificationsAsRead` clears one conversation | ✅ |
| `markAllAsRead` clears the whole badge | ✅ |
| `clearRead` keeps only unread items | ✅ |
| Duplicate message notifications are ignored | ✅ |
| Open chat replies do not create notifications | ✅ |
| Inactive chat replies create a notification | ✅ |
| Opening the target chat marks its notifications read | ✅ |
| Muted chats do not create notifications | ✅ |
| Group notifications use the group format | ✅ |
| Leaving a group removes its notifications | ✅ |
| Panel tabs, counts, and empty states work | ✅ |
| Escape, backdrop, and X all close the panel | ✅ |
| Selecting a notification opens and highlights its message | ✅ |

---

## 24. Profile and Settings

Two protected account pages complete the application. **Profile** shows the signed-in user, live statistics, and an edit form. **Settings** controls the theme, notification alerts, and privacy preferences.

Both pages use `AccountLayout`, which keeps the brand, account links, user summary, and sign-out button in one place.

### Files

| File | Purpose |
|---|---|
| `src/pages/Profile.jsx` | Profile preview, statistics, and the edit form. |
| `src/pages/Settings.jsx` | Appearance, notification, privacy, and reset controls. |
| `src/components/layout/AccountLayout.jsx` | Shared account header, sidebar, links, and sign-out. |
| `src/components/settings/ToggleSwitch.jsx` | Accessible on/off switch used by the settings page. |
| `src/components/layout/ThemeController.jsx` | Applies the saved theme to the whole app. |
| `src/store/settingsStore.js` | Persisted theme and preference state. |
| `src/utils/themeUtils.js` | Theme validation and dark-mode class helper. |
| `src/components/layout/Sidebar.jsx` | Profile and Settings now navigate to their pages. |

### Routes and layout

The two pages are normal protected routes:

```jsx
<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>

<Route
  path="/settings"
  element={
    <ProtectedRoute>
      <Settings />
    </ProtectedRoute>
  }
/>
```

`AccountLayout` provides:

- The PulseChat brand and a **Back to chats** link.
- The signed-in user's avatar, name, and username.
- Profile and Settings navigation with an active state.
- A sign-out button.
- A single-column layout on small screens and a sidebar layout on large screens.

### Profile page

The profile page has two parts.

**Preview card** — avatar, name, username, bio, and three live statistics:

| Statistic | Source |
|---|---|
| Messages sent | Messages in the chat store sent by the current user. |
| Groups | Group chats that include the current user. |
| Contacts | Length of `contactIds` in the contact store. |

The preview updates as the user types because the form uses `useWatch`:

```jsx
const previewName = useWatch({ control, name: "name" });
const previewAvatar = useWatch({ control, name: "avatar" });
const aboutValue = useWatch({ control, name: "about" }) ?? "";
```

**Edit form** — React Hook Form and Zod validate:

- Full name: 2–50 characters.
- Username: 3–20 letters, numbers, or underscores.
- Email: a valid email address.
- Avatar URL: empty or a valid `http(s)` image URL.
- About: up to 160 characters.

The avatar field also offers five demo avatars. Selecting one calls `setValue` with validation, so the preview and form state update together.

Saving simulates a short request, calls `updateProfile(values)` in the auth store, resets the form to the saved values, and shows a success toast. Because the auth store is persisted, the updated name, username, avatar, email, and bio survive a reload.

### Settings store

`settingsStore.js` has these defaults:

```js
export const DEFAULT_SETTINGS = {
  theme: "system",
  messageNotifications: true,
  groupNotifications: true,
  showReadReceipts: true,
  showOnlineStatus: true,
};
```

| Action | Effect |
|---|---|
| `setTheme(theme)` | Accepts `light`, `dark`, or `system` and ignores anything else. |
| `updateSetting(key, value)` | Changes one preference. |
| `resetSettings()` | Restores every default. |

The store is persisted under `pulsechat-settings`, so preferences survive a reload.

### Theme handling

`ThemeController` reads the theme and applies it to the `<html>` element:

```js
document.documentElement.classList.toggle("dark", shouldUseDark);
document.documentElement.style.colorScheme = shouldUseDark
  ? "dark"
  : "light";
```

- **Light** removes the `dark` class.
- **Dark** adds the `dark` class.
- **System** follows `prefers-color-scheme` and listens for changes while the page is open.

Tailwind's `dark:` classes react to the class immediately, so the login page, dashboard, account pages, dialogs, and notification panel all switch together. `colorScheme` also keeps native controls such as scrollbars and form widgets readable.

### Settings that change the app

The switches are connected to real behavior, not just stored values.

| Setting | Effect |
|---|---|
| Message notifications | Controls bell alerts for replies in other private chats. |
| Group notifications | Controls bell alerts for group replies and is disabled when message notifications are off. |
| Show online status | Shows or hides the signed-in user's status dot in the sidebar, account layout, and profile preview. |
| Show read receipts | Shows or hides the sent, delivered, and read ticks on the user's own messages. |

The chat store checks the notification settings before creating an alert:

```js
const settings = useSettingsStore.getState();
const notificationsEnabled =
  settings.messageNotifications &&
  (!isGroup || settings.groupNotifications);
```

Muted conversations remain silent regardless of these switches. Existing notifications are not deleted when alerts are turned off; only new alerts are suppressed.

`MessageBubble` reads the read-receipt preference:

```jsx
{isOwn && showReadReceipts && (
  <MessageStatus status={message.status} />
)}
```

### Resetting preferences

The bottom of the settings page has a **Reset settings** button. It restores the defaults, switches the theme back to system, and shows a toast. Notification and privacy switches return to on.

### Testing

| Check | Result |
|---|---|
| Profile route is protected and renders the account layout | ✅ |
| Sidebar Profile and Settings links navigate correctly | ✅ |
| Profile preview updates as fields change | ✅ |
| Demo avatar buttons update the avatar field | ✅ |
| Invalid name, username, email, and avatar URL show errors | ✅ |
| Saving updates the auth store and persists after reload | ✅ |
| Profile statistics match the stores | ✅ |
| Theme cards change light, dark, and system appearance | ✅ |
| System theme follows `prefers-color-scheme` changes | ✅ |
| Theme and preferences survive a reload | ✅ |
| Message notification switch suppresses new bell alerts | ✅ |
| Group notification switch suppresses group alerts | ✅ |
| Online status switch hides the user's status dot | ✅ |
| Read receipts switch hides message ticks | ✅ |
| Reset settings restores all defaults | ✅ |

---

## 25. Responsive Design

The app is usable on phones, tablets, and desktops. Most screens use one set of components; Tailwind breakpoints change the layout instead of duplicating pages.

### Breakpoints used

| Breakpoint | Width | Main behavior |
|---|---|---|
| Base | Below 640px | Single panel, compact spacing, full-width cards and dialogs. |
| `sm` | 640px and up | Two-column form rows, inline chat header call buttons, larger text hints. |
| `md` | 768px and up | Conversation list and chat window side by side; the mobile back button disappears. |
| `lg` | 1024px and up | Navigation rail replaces the mobile drawer; account page gains a sidebar; notifications become a flyout. |
| `xl` | 1280px and up | Conversation details panel is added beside the chat window. |

### Mobile chat switching

On phones, the conversation list and chat window share one screen. Because the chat column uses `hidden md:flex`, selecting a chat alone would not reveal it, so `DashboardLayout` also reads the active conversation and switches the two panels:

```jsx
const activeChatId = useChatStore((state) => state.activeChatId);

<section
  className={`w-full shrink-0 flex-col ... md:flex ${
    activeChatId ? "hidden" : "flex"
  }`}
>
  {conversationList}
</section>

<section
  className={`min-w-0 flex-1 flex-col ... md:flex ${
    activeChatId ? "flex" : "hidden"
  }`}
>
  {chatWindow}
</section>
```

- No chat selected: the conversation list fills the phone screen.
- Chat selected: the list is hidden and the chat window fills the screen.
- On tablets and larger screens both columns are visible, so the conditional classes do not remove either panel.

The phone top bar is also hidden while a chat is open, because `ChatHeader` becomes the top bar:

```jsx
<header
  className={`h-16 ... lg:hidden ${
    activeChatId ? "hidden md:flex" : "flex"
  }`}
>
```

This avoids showing two stacked headers on a small screen.

### Back to the conversation list

`ChatHeader` has a phone-only back button. `ChatWindow` passes a handler that closes local search state first, then clears the selected chat:

```jsx
// ChatWindow.jsx
const closeChat = useChatStore((state) => state.closeChat);

function handleBack() {
  handleCloseSearch();
  closeChat();
}

<ChatHeader ... onBack={handleBack} />

// ChatHeader.jsx
<button
  type="button"
  onClick={onBack}
  aria-label="Back to conversations"
  className="... md:hidden"
>
  <ArrowLeft size={20} />
</button>
```

`closeChat()` clears `activeChatId`, so `DashboardLayout` automatically shows the conversation list again. The same state change also closes reply and edit modes through the chat store.

### Chat header on small screens

The header keeps the back button, avatar, name, status, search, and details button. The voice and video call buttons are hidden below `sm` to leave room for the conversation name:

```jsx
<HeaderButton
  label="Voice call"
  icon={Phone}
  className="hidden sm:inline-flex"
  ...
/>
```

The header also uses smaller horizontal padding below `sm`. The conversation name and subtitle use `truncate`, so long names do not push the action buttons off screen.

### Message list and composer

- Message bubbles use `max-w-[85%]` on phones and `sm:max-w-[72%]` on larger screens.
- The composer stacks the attachment button, input, emoji button, and send button in one flexible row.
- The textarea grows up to `max-h-36` and the keyboard hint is hidden below `sm`.
- The emoji picker is `min(320px, calc(100vw - 1.5rem))`, so it stays inside the viewport. It opens above the composer and moves to the right on larger screens.
- Drag-and-drop and attachment previews use the same layout at every size.

### Dialogs and notifications

- `Modal` keeps `p-4` around the dialog, `max-h-[90vh]`, and a scrollable body. On a phone it is nearly full width but still has a backdrop margin.
- Long contact, group, media, and forward dialogs scroll inside the modal rather than scrolling the page.
- `NotificationsPanel` is a near-full-screen panel on phones and tablets (`inset-x-3 top-20 bottom-3`) and a flyout beside the navigation rail on desktop (`lg:left-24 lg:w-96`).
- The panel closes with Escape, the backdrop, or the X button at every size.

### Account and authentication pages

- `AccountLayout` is a single column below `lg`, with the user card, account links, and sign-out button above the page content.
- The account navigation stays a horizontal row on phones and becomes a vertical sidebar at `lg`.
- Profile statistics use one column on phones and three at `sm`.
- Profile and registration form fields use one column on phones and two at `sm`.
- `AuthLayout` hides the decorative branding panel below `lg` and shows a compact logo above the form instead.
- Form cards use `p-6` on phones and `sm:p-8` on larger screens.

### Testing checklist

| Check | Result |
|---|---|
| Phone shows the conversation list when no chat is selected | ✅ |
| Selecting a chat replaces the list with the chat window | ✅ |
| The chat header back button returns to the list | ✅ |
| The phone top bar does not stack above the chat header | ✅ |
| Tablet keeps the list and chat visible together | ✅ |
| Desktop keeps the navigation rail and both chat columns | ✅ |
| Wide desktop adds the details panel | ✅ |
| Long chat names truncate without pushing header actions away | ✅ |
| Voice and video buttons are hidden on very small screens | ✅ |
| Emoji picker stays inside a narrow viewport | ✅ |
| Dialogs have margins and scroll inside the viewport | ✅ |
| Notification panel is full-screen-ish on phones and a flyout on desktop | ✅ |
| Account and auth pages stack cleanly on phones | ✅ |
| Light and dark themes work at every breakpoint | ✅ |

### Responsive limitations

- There is no touch-specific gesture, swipe navigation, or long-press menu.
- The details panel is only shown on very wide screens. Phones and tablets use the group info dialog or header actions instead.
- The notification panel uses a fixed top and bottom offset on phones; very short landscape screens may feel tight.
- Breakpoints are based on viewport width, not device type, so split-screen browser windows follow the same rules.
- The app has not been tested on physical iOS or Android devices as part of this frontend phase.

---

## 26. Testing

The tests check the frontend at two levels: fast store and utility tests that run in Node, and browser end-to-end tests that exercise real user flows in Chromium.

### Test commands

```bash
npm test        # store and utility tests (Node's built-in test runner)
npm run lint    # oxlint
npm run build   # production build
```

The project test script is:

```json
"test": "node --test tests/"
```

Node 20's built-in test runner is used instead of Vitest because the current Vitest and jsdom versions are not compatible with this Node version. The tests do not need a browser or a test framework dependency.

### Store and utility tests

| File | Tests | What it covers |
|---|---|---|
| `tests/setup.js` | — | Fake `window`, `localStorage`, and `document` helpers so Zustand persistence works outside a browser. |
| `tests/utils.test.js` | 13 | Chat time formatting, sorting, participants, date grouping, previews, file sizes, attachment limits, blob URL cleanup, and theme helpers. |
| `tests/stores.test.js` | 13 | Demo login and logout, profile updates, contacts, notification actions and limits, and settings persistence. |
| `tests/chatStore.test.js` | 30 | Chat selection, unread counts, sending, simulated replies, notifications, private chats, groups, admins, leaving, editing, deleting, forwarding, reactions, and typing. |

All **56** tests pass. The tests import the real stores and mock data, so they catch mismatches between store actions and the data they depend on.

### Browser end-to-end tests

The temporary Playwright suite lives outside the project at `/tmp/opencode/pulsechat-e2e`. Playwright is not added to the project dependencies because this phase is frontend-only and the suite is a temporary verification tool.

```bash
cd /tmp/opencode/pulsechat-e2e
npx playwright test
```

The Playwright config starts the Vite dev server on port `5199`, runs one worker, and keeps a trace and screenshot when a test fails.

| Spec file | Tests | What it covers |
|---|---|---|
| `auth.spec.js` | 7 | Protected routes, login validation, invalid credentials, demo login, logout, registration validation, duplicate email, and remember me. |
| `chat.spec.js` | 10 | Conversation search and filters, opening a chat, sending, simulated typing and reply, replying, editing, deleting, forwarding, reactions, and message search. |
| `contacts-groups.spec.js` | 7 | Contact search/add/remove, starting a private chat, group search, member management, leaving, and creating a group. |
| `notifications-media.spec.js` | 5 | Notification counts, opening a notification, marking all read, clearing read items, shared media filters, attachments, and attachment removal. |
| `profile-settings.spec.js` | 7 | Profile validation, saving and reloading, discarding changes, theme persistence, notification/privacy switches, read receipts, and resetting settings. |
| `responsive.spec.js` | 6 | Phone list/chat switching, the back button, the mobile drawer, a mobile dialog, the tablet two-column layout, and the desktop three-column layout. |

All **42** browser tests pass: 36 desktop tests and 6 mobile/tablet tests.

### Final verification results

| Check | Result |
|---|---|
| `npm test` | ✅ 56 / 56 passed |
| Playwright desktop suite | ✅ 36 / 36 passed |
| Playwright mobile/tablet suite | ✅ 6 / 6 passed |
| `npm run lint` | ✅ No errors |
| `npm run build` | ✅ Built successfully |
| Dev routes `/`, `/login`, `/register`, `/dashboard`, `/profile`, `/settings` | ✅ HTTP 200 |
| Existing settings/notification integration test | ✅ Passed |

### Issues found while testing

- The demo user's name had a trailing space, which made avatar initials and message text inconsistent. It was corrected in the mock data.
- Some tests originally hardcoded the demo user's display name. They now read the name from `src/data/users.js`, so renaming the demo user does not break the tests.
- Several assertions matched both a message bubble and the conversation preview. They now target the first match or a specific panel.
- The group navigation button and the "Groups" conversation filter share the same text. Tests now scope the group dialog actions to the sidebar navigation.

### Testing limitations

- End-to-end tests are not stored in the project and require the temporary Playwright folder and browser binaries. They are not part of a CI pipeline.
- Only Chromium is tested. Firefox and WebKit are not covered.
- There are no component rendering tests yet. Store and utility tests run in Node without a DOM.
- There is no visual regression testing and no automated accessibility audit.
- Simulated replies use real timers, so those tests are slower than the store tests.
- Mobile behavior is tested with Chromium device emulation, not on a physical iOS or Android device.
- Tests use the mock frontend data. They do not validate a backend, network failure handling, or multi-user synchronization.

---

## 27. Development Status

| Step | Description | Status |
|---|---|---|
| 1 | Initialize React + Vite and install dependencies | ✅ Complete |
| 2 | Configure Tailwind CSS and global styling | ✅ Complete |
| 3 | Create the simple folder structure | ✅ Complete |
| 4 | Create common reusable components | ✅ Complete |
| 5 | Create Login and Registration pages | ✅ Complete |
| 6 | Configure React Router | ✅ Complete |
| 7 | Create mock users, conversations, and messages | ✅ Complete |
| 8 | Create Zustand stores | ✅ Complete |
| 9 | Build the dashboard layout | ✅ Complete |
| 10 | Build the conversation list | ✅ Complete |
| 11 | Build the chat header and message window | ✅ Complete |
| 12 | Implement sending and displaying mock messages | ✅ Complete |
| 13 | Implement message actions | ✅ Complete |
| 14 | Implement search and contact management | ✅ Complete |
| 15 | Implement group chat | ✅ Complete |
| 16 | Implement media sharing UI | ✅ Complete |
| 17 | Implement notifications | ✅ Complete |
| 18 | Implement profile and settings | ✅ Complete |
| 19 | Implement responsive design | ✅ Complete |
| 20 | Test all frontend features | ✅ Complete |
| 21 | Complete README.md | ✅ Complete |
| 22 | Complete CONCEPTS_AND_SYNTAX.txt | ⏳ Pending |

The frontend implementation and README are complete. Step 22 is the final documentation pass over `CONCEPTS_AND_SYNTAX.txt`.

---

## 28. Known Limitations

- There is no real backend yet.
- Authentication is simulated.
- Only the demo account can sign in.
- Registration does not create a permanent account, so newly registered users cannot sign in yet.
- The signed-in session is saved in `localStorage`, not in a secure server session.
- The chat window, conversation list, details panel, group tools, media sharing, notifications, profile, and settings are real.
- Media attachments use local blob URLs and are not uploaded. Sent previews stop working after a page reload, and the file never leaves the browser.
- Media sharing is limited to one attachment per message and 20 MB per file. There is no image compression, camera capture, or upload progress yet.
- The shared media library only lists attachments already loaded in the frontend. It does not fetch older media from a server.
- Message actions (reply, copy, forward, edit, delete) and reactions update frontend state only. Pins and stars remain display-only.
- Edits, deletes, reactions, forwards, contact changes, group creation, member changes, and leaving are lost when the page reloads.
- Header actions for search are connected. Group details open the group info dialog. Private details are shown in the wide-screen panel, and calls still show information toasts.
- Message search only covers the open conversation. There is no search across all messages yet.
- Contact search and management work in the contacts dialog, but contact changes are not saved to a database.
- Group creation only offers contacts as initial members. Admins can add contacts later, but there is no invite link or public group discovery.
- Leaving a group removes it from the current user's list only. A real backend would also update the other members and transfer admin rights.
- Group avatars are generated from the group name. Custom group avatar uploads are not available yet.
- Profile edits are saved in this browser's `localStorage`. They are not uploaded to a server or shared with other users.
- Avatars are chosen by URL or from demo presets. There is no image file upload, cropping, or camera capture for profile photos.
- Settings are stored in this browser only. Changing the theme or preferences does not sync to another device.
- The read-receipt and online-status switches change what this demo displays. They do not send privacy choices to a real server.
- Notifications are frontend-only and seeded from mock data. They are not saved and reset when the page reloads.
- Only simulated replies create new notifications. There is no browser push notification, sound, or email alert.
- Notification targets are mock ids. A notification whose conversation no longer exists is shown but cannot be opened.
- Messages are stored in frontend state and mock data.
- New messages reset when the page reloads because there is no database yet.
- Mock timestamps are generated when the app loads, so they are relative to the current time and are not permanent.
- Real-time behavior is simulated with typing indicators, read receipts, and automatic mock replies.
- The simulated reply is always a short canned response and is not generated by another person.
- The production build emits a chunk-size warning for the main JavaScript bundle (about 541 KB minified). Large dialogs and the emoji picker are lazy-loaded, but further route-level code splitting is still possible.
- Data will not persist across devices or users.

---

## 29. Future Backend Integration Plan

The frontend is prepared for a future backend using:

- Node.js
- Express.js
- MongoDB with Mongoose
- Socket.IO
- JWT authentication

Mock functions will be replaced with Axios API calls, and simulated real-time events will be replaced with Socket.IO events.

### Suggested data model

| Collection | Main fields |
|---|---|
| Users | `name`, `username`, `email`, `passwordHash`, `avatar`, `about`, `online`, `lastSeen` |
| Chats | `type` (`private` or `group`), `name`, `about`, `avatar`, `participantIds`, `adminIds`, `pinned`, `muted` |
| Messages | `chatId`, `senderId`, `text`, `type`, `attachment`, `replyToId`, `reactions`, `status`, `createdAt`, `edited` |
| Notifications | `type`, `title`, `body`, `actorId`, `chatId`, `messageId`, `read`, `createdAt` |

### Suggested REST endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/auth/login` | Sign in and return a JWT and user profile. |
| `POST` | `/api/auth/register` | Create a real account. |
| `GET` | `/api/auth/me` | Restore the signed-in session. |
| `PATCH` | `/api/users/me` | Update the profile. |
| `GET` | `/api/chats` | Load the conversation list. |
| `POST` | `/api/chats/private` | Find or create a private chat. |
| `POST` | `/api/chats/group` | Create a group. |
| `PATCH` | `/api/chats/:chatId` | Update members, admins, pin, or mute state. |
| `GET` | `/api/chats/:chatId/messages` | Load message history with pagination. |
| `POST` | `/api/chats/:chatId/messages` | Send a message. |
| `PATCH` | `/api/messages/:messageId` | Edit a message. |
| `DELETE` | `/api/messages/:messageId` | Delete a message. |
| `POST` | `/api/messages/:messageId/reactions` | Add or remove a reaction. |
| `GET` | `/api/notifications` | Load notifications. |
| `PATCH` | `/api/notifications/:id/read` | Mark one notification as read. |
| `POST` | `/api/uploads` | Upload an attachment and return its URL. |

### Suggested Socket.IO events

| Event | Direction | Purpose |
|---|---|---|
| `message:new` | Server → client | Add a message to the open chat or another conversation. |
| `message:updated` | Server → client | Apply an edit or reaction change. |
| `message:deleted` | Server → client | Remove a deleted message. |
| `typing:start` / `typing:stop` | Both | Show and clear the typing indicator. |
| `presence:update` | Server → client | Update online and last-seen state. |
| `notification:new` | Server → client | Add a notification and unread count. |
| `chat:created` | Server → client | Add a new private chat or group to the list. |

### Migration checklist

1. Create the Express server, MongoDB models, and JWT middleware.
2. Add an Axios client and replace the simulated auth store actions.
3. Load users, chats, messages, and notifications from the API.
4. Move send, edit, delete, forward, reaction, contact, and group actions to API calls.
5. Replace simulated replies and timers with Socket.IO events.
6. Replace local blob previews with real uploads and stored attachment URLs.
7. Add server-side validation, authorization checks, rate limits, and error handling.
8. Point the existing Playwright suite at the full stack and add API tests.

The component structure, Zustand selectors, Tailwind layouts, and most UI behavior can stay the same. The stores become the place where API responses and socket events meet the existing components.

---

## 30. Project Documentation

| File or folder | Purpose |
|---|---|
| `README.md` | Setup, feature guides, architecture, testing, limitations, and backend plan. |
| `CONCEPTS_AND_SYNTAX.txt` | Beginner-friendly revision notes for the React, JavaScript, Zustand, routing, styling, and testing concepts used in the project. |
| `tests/` | Node store and utility tests plus the shared browser-global helpers. |
| `/tmp/opencode/pulsechat-e2e` | Temporary Playwright suite used for Step 20 verification. It is outside the project and is not a project dependency. |

### Suggested reading order

1. Sections 1–9 to install and run the app.
2. Sections 10–15 for components, routing, mock data, and stores.
3. Sections 16–25 for each feature and its responsive behavior.
4. Section 26 for the testing approach and results.
5. Sections 27–29 for status, limitations, and the backend plan.
6. `CONCEPTS_AND_SYNTAX.txt` for the syntax and concept revision guide.

The README is the source of truth for setup and feature behavior. `CONCEPTS_AND_SYNTAX.txt` explains how the code works and is finalized in Step 22.

---

## 31. License

This project is for learning and development purposes.
