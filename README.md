# Community Discussion Forum with Real-Time Chat

A full-stack MERN application that combines a discussion forum with real-time chat, built with React, Node.js, Express, MongoDB, and Socket.IO. Users can create discussions, post comments, and chat live with other online members in dedicated discussion rooms.

## Problem Statement
Online communities need both asynchronous discussion threads and instant real-time conversation. This project provides a unified platform where persistent forum posts coexist with live, room‑based chat, enhancing engagement and collaboration.

## Features
- User registration & login (JWT authentication)
- Create, view, update, delete discussions
- Comment system on discussions
- Real-time chat inside each discussion room using Socket.IO
- Typing indicator, online user list
- Instant notifications for new discussions/comments
- Responsive UI with Tailwind CSS

## Tech Stack
**Frontend:** React, React Router, Axios, Socket.IO-client, Tailwind CSS  
**Backend:** Node.js, Express, Mongoose, Socket.IO, JWT, bcryptjs  
**Database:** MongoDB

## Architecture
- REST APIs for CRUD operations on users, discussions, comments.
- Socket.IO server handles real-time communication: joins rooms, broadcasts messages, tracks online users.
- JWT middleware protects routes.
- Frontend uses AuthContext for state and token management.

## Folder Structure
Community-Discussion-Forum-RealTime-Chat/
├── client/ # React app
│ ├── src/
│ │ ├── components/ # Reusable UI components
│ │ ├── pages/ # Route pages
│ │ ├── services/ # Axios instance
│ │ ├── sockets/ # Socket.IO client
│ │ ├── context/ # Auth context
│ │ └── ...
│ └── ...
├── server/ # Express server
│ ├── models/ # Mongoose schemas
│ ├── routes/ # API routes
│ ├── controllers/ # Route logic
│ ├── middleware/ # Auth middleware
│ ├── sockets/ # Socket event handlers
│ ├── config/ # DB connection
│ └── server.js
└── README.md

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user |
| GET | /api/discussions | Get all discussions |
| POST | /api/discussions | Create discussion |
| GET | /api/discussions/:id | Get single discussion |
| PUT | /api/discussions/:id | Update discussion |
| DELETE | /api/discussions/:id | Delete discussion |
| GET | /api/discussions/:id/comments | Get comments |
| POST | /api/discussions/:id/comments | Add comment |

## Socket.IO Events
- `join_room` – Client joins a discussion room.
- `leave_room` – Client leaves room.
- `chat_message` – Send a message.
- `new_message` – Server broadcasts incoming message.
- `online_users` – List of online users in room.
- `user_joined` / `user_left` – Join/leave notifications.
- `typing` / `stop_typing` – Typing indicators.
- `new_discussion` – Broadcast when new discussion created.
- `new_comment` – Broadcast new comment in the specific discussion room.

## How to Run Locally
1. Clone the repo.
2. `cd server` → `npm install` → create `.env` → `npm run dev`.
3. `cd client` → `npm install` → create `.env` → `npm start`.
4. Ensure MongoDB is running.
5. Open `http://localhost:3000` in two browser tabs to see real-time magic.

## Learning Outcomes
- Building secure REST APIs with Express & Mongoose.
- Implementing JWT authentication.
- Designing real-time communication with Socket.IO rooms.
- Managing global state in React using Context API.
- Professional folder structure for full-stack projects.
- GitHub workflows and README documentation.

## Screenshots
 docs folder 