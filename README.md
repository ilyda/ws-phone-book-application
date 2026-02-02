WebSocket-Based Phone Book Application

A real-time phone book application built with Node.js, WebSockets, Redis, and a React frontend.
The system supports multiple simultaneous clients and keeps all phone book data synchronized in real time.

🎯 Purpose

This project demonstrates:

Real-time communication with WebSockets

Backend state management

Multi-client synchronization

Connection monitoring (ping/pong)

Clean architecture and system design

🚀 How to Run the Project
✅ Requirements

Make sure you have installed:

Node.js (v18+ recommended)

Redis

npm or yarn

VS Code (recommended)

📦 Backend Setup (WebSocket Server)
cd server
npm install

Start Redis

Local:

redis-server


or Docker:

docker run -p 1453:6379 redis

Run Server
node index.js


Server runs at:

ws://127.0.0.1:8000

💻 Frontend Setup (Client)
cd client
npm install
npm run dev


Open in browser:

http://localhost:5173

🔐 Demo Login Accounts

Use the following test credentials:

Username	Password
ilayda	123456
ahmet	123456
📡 Features

✔ WebSocket real-time communication
✔ Redis server-side storage
✔ Live synchronization across clients
✔ Online user tracking
✔ Ping/Pong connection health check
✔ Add / Update / Delete phone book entries
✔ Automatic reconnect support

🧱 System Architecture
React Client
     │
WebSocket Connection
     │
Node.js WebSocket Server
     │
Redis Storage

📩 WebSocket Message Format (Example)
Add Entry
{
  "type": "ADD_USER",
  "username": "ilayda",
  "payload": [{ "id": 123, "name": "Alice", "phone": "+905xxxxxxxx" }]
}

Delete Entry
{
  "type": "DELETE_USER",
  "username": "ilayda",
  "payload": [{ "id": 123 }]
}

⚠ Known Limitations

Redis runs in-memory by default

Simple authentication logic

No persistent database

🌟 Optional Improvements

JWT authentication

Database persistence

UI improvements

Unit tests

User permissions

📥 Getting the Project
Option 1 – Clone (Recommended)
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name

Option 2 – Download ZIP

Click Code → Download ZIP, extract, and open in VS Code.

✅ Usage Flow

Start Redis

Start WebSocket server

Start frontend

Login with demo account

Manage phone book in real time