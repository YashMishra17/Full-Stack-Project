🎓 TutorArc Live Session
Project Overview

This project is a Full Stack Live Session Application for online learning. It allows an admin to start a live session with their webcam and share it with students via a unique session link. Students joining the session can watch the admin’s webcam in real-time with full video controls.

✨ Highlights:

📹 Real-time live webcam streaming from admin to students

🔗 Unique session URLs with session persistence

🎛 Full video controls for both admin and students (play, pause, volume, fullscreen)

💻 Built with modern, scalable technologies

Technologies Used

Backend: Node.js, Express.js

Database: SQLite

Real-time Streaming: WebRTC, Socket.io

Frontend: HTML, CSS, JavaScript

How It Works

👨‍💻 Admin opens the panel and clicks START SESSION.

📹 Admin webcam feed is captured and displayed live.

🔗 Unique session URL is generated for students.

🧑‍🎓 Students open the URL to join the live session.

🎛 Both admin and students have full video controls.

Folder Structure
tutorarc-live-session/
├─ src/
│  ├─ server.js          # Backend server
│  ├─ routes/sessions.js # Session creation API
│  └─ database/db.js     # SQLite database
└─ public/
   ├─ index.html         # Admin panel
   ├─ session.html       # Student view
   ├─ styles.css         # Shared styling
   └─ js/
       ├─ admin.js       # Admin-side JS
       └─ student.js     # Student-side JS

Setup Instructions

📂 Clone or download the project and open in VS Code.

⚙️ Install dependencies:

npm install express sqlite3 uuid cors socket.io


🚀 Start the server:

npm start


Server runs at http://localhost:3000.

👨‍💻 Open admin panel: http://localhost:3000/index.html

Click START SESSION

Webcam feed appears

Copy the session URL for students

🧑‍🎓 Open student session: paste URL in a browser tab or device

Students see live webcam feed

Full video controls available

Database

📂 SQLite database live_sessions.db stores:

id → Auto-increment primary key

type → Admin or student

unique_id → Session ID

userurl → Session URL

Key Achievements / Skills Demonstrated

🚀 Implemented real-time webcam streaming with WebRTC

💻 Built a full-stack application integrating backend, frontend, and database

🔐 Managed unique session IDs for persistent sessions

🎛 Enabled live video controls for multiple participants

Usage Notes

📷 Allow camera and microphone permissions

🌐 Use Chrome or Firefox for best WebRTC support

👨‍💻 Admin must start session before students join

