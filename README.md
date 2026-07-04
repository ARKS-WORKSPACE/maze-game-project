# 🎮 Maze Chase Game

A dynamic 2D canvas-based arcade maze game where players collect coins while escaping a smart, pathfinding enemy. The application features user authentication (Register/Login) with token-based page protection, built using a Node.js/Express backend and vanilla JavaScript frontend.

---

## ✨ Features

- **🎮 Engaging Gameplay**: Fast-paced 2D maze chase where the player must navigate and gather coins while avoiding the enemy.
- **🧠 Smart Enemy AI**: The enemy tracks and pursues the player dynamically in real-time.
- **🔐 Secure Authentication**: Full user signup and login flow powered by Express, `bcryptjs` for secure password hashing, and JSON Web Tokens (JWT) for session management.
- **🚪 Route Protection**: Simple middleware protection (`protect.js`) redirects unauthenticated users to the login screen.
- **🎵 Retro Audio & UI**: looping arcade soundtrack with interactive controls (play, pause, volume, status indicators) and high score persistence via HTML5 LocalStorage.
- **🎨 Glassmorphic sidebar**: Clean visual design built with Vanilla CSS.

---

## 🛠️ Tech Stack

### Frontend
- **HTML5 Canvas**: Handles high-performance rendering of the game loop, maze blocks, coins, player, and enemy.
- **Vanilla JavaScript (ES6)**: Coordinates game states, controls input, and queries authentication APIs.
- **CSS3**: Premium glassmorphism styling, responsive layouts, and animations.

### Backend
- **Node.js & Express**: Simple, lightweight REST API for user authentication.
- **bcryptjs**: Used to securely hash and compare user passwords.
- **JSON Web Tokens (JWT)**: Generates secure authentication tokens for verification.
- **CORS**: Enabled cross-origin resource sharing to connect frontend pages directly to the API server.

---

## 📂 Project Structure

```
maze-game-project/
├── backend/
│   ├── server.js            # Express server (Authentication endpoints & JWT logic)
│   ├── package.json         # Node.js dependencies & scripts
│   └── package-lock.json
├── frontend/
│   ├── index.html           # Main Game UI
│   ├── login.html           # Login screen
│   ├── register.html        # Register screen
│   ├── style.css            # Stylesheets
│   ├── game.js              # Canvas game logic, score handling & gameplay loop
│   ├── auth.js              # Auth API connection & form submissions
│   ├── protect.js           # Frontend route protection (JWT validation)
│   ├── background.jpg       # Gameplay background image
│   └── beat_loop.mp3        # Arcade loop sound track
├── .gitignore               # Ignored files (node_modules, etc.)
└── README.md                # Project documentation (this file)
```

---

## 🚀 Setup & Installation

Follow these steps to run the backend and frontend services locally.

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v16.0.0 or higher is recommended).

### 2. Run the Backend Server
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Start the Express server:
   ```bash
   npm start
   ```
   The server will start running on [http://localhost:3000](http://localhost:3000).

### 3. Run the Frontend Game
1. Since the frontend is written in vanilla HTML/CSS/JavaScript, you can simply open the `frontend/login.html` file in any modern web browser.
2. For the best experience (avoiding CORS and asset load issues with file URLs in some browsers), serve the frontend folder using a local development server like **Live Server** (VS Code extension) or running:
   ```bash
   npx serve frontend
   ```
3. Open the given local server link (e.g. `http://localhost:5000` or `http://127.0.0.1:5500/login.html`) to access the application.

---

## 🕹️ How to Play

1. **Register & Log In**: Start by creating an account on the register page, then log in using your credentials.
2. **Control your Player**: Use the standard controls (keyboard arrow keys or standard controls mapped in the game) to move the player around the maze.
3. **Collect Coins**: Walk over yellow coins to gain points.
4. **Avoid the Enemy**: The red agent is constantly tracking you. If it makes contact, the game is over!
5. **Mute/Play Music**: Click the sidebar music button to toggle the arcade audio track.
6. **High Score**: Try to beat your personal high score, which will persist across browser refreshes!
