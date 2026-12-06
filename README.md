# Real-Time Chat Application — Frontend

A modern, responsive chat application frontend built with React, Vite, Tailwind CSS, React Router, and Zustand.

> **Scope:** Frontend only. No backend, database, JWT, or Socket.IO connection is implemented yet.
> Mock data and simulated real-time behavior are used so the interface can be explored and tested.

## 🎨 Figma Design & Prototype

Explore the PulseChat UI/UX design and interactive prototype.

| Resource | Link |
|---|---|
| 🎨 Figma Design | [View Design](https://www.figma.com/design/0l1DJnlzbYtF9jYU5Cas7X/PulseChat-%E2%80%94-Premium-Messaging-UI-UX?node-id=1-4&p=f) |
| 🚀 Interactive Prototype | [View Prototype](https://www.figma.com/proto/0l1DJnlzbYtF9jYU5Cas7X/PulseChat-%E2%80%94-Premium-Messaging-UI-UX?node-id=57-2&t=t3rzxS4Yukp4SoGA-1) |

<div align="center">
  <img src="https://raw.githubusercontent.com/Parveg-1/real-time-chat/main/fig%201.png" width="48%" />
  <img src="https://raw.githubusercontent.com/Parveg-1/real-time-chat/main/fig%202.png" width="48%" />
</div>

## At a Glance

| Item | Value |
|---|---|
| Project status | ✅ Frontend complete |
| Demo email | `demo@chat.com` |
| Demo password | `123456` |
| Main routes | `/login`, `/register`, `/dashboard`, `/profile`, `/settings` |
| State management | Zustand |
| Styling | Tailwind CSS v4 with class-based dark mode |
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
