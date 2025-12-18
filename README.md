# Tic-Tac-Toe Multiplayer Game

A real-time, two-player Tic-Tac-Toe game built with Next.js (App Router), Socket.io, and Tailwind CSS.

## Features

- 🎮 Real-time multiplayer gameplay
- 🔗 Room-based gameplay via unique URLs
- 🔄 Synchronized game state across all players
- ⏱️ Turn management to prevent invalid moves
- 🏆 Winner detection and draw handling
- 🔃 Reset functionality for both players
- 📱 Responsive design with Tailwind CSS
- 🎨 Clean and modern UI

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The server will start on `http://localhost:3000`

### How to Play

1. **Create a Room**: Click "Create New Room" on the home page
2. **Share the URL**: Copy the room URL and share it with a friend
3. **Join the Room**: Your friend can either:
   - Click the shared link, or
   - Enter the room ID on the home page and click "Join Room"
4. **Play**: Once both players are connected, the game starts automatically
   - Player 1 plays as X (goes first)
   - Player 2 plays as O
5. **Reset**: Click the "Reset Game" button to start a new game

## Project Structure

```
├── app/
│   ├── game/
│   │   └── [roomId]/
│   │       └── page.tsx      # Game page with Socket.io connection
│   ├── globals.css           # Global styles with Tailwind
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page (create/join room)
├── components/
│   └── TicTacToeGame.tsx     # Main game component
├── server.js                 # Express + Socket.io server
├── package.json
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## Technologies Used

- **Next.js 14** - React framework with App Router
- **Socket.io** - Real-time bidirectional communication
- **Express** - Server framework
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **TypeScript** - Type safety

## How It Works

1. **Server (server.js)**: 
   - Express server handles HTTP requests
   - Socket.io manages WebSocket connections
   - Game state is stored in memory (per room)
   - Handles room joining, moves, win detection, and resets

2. **Client (Next.js App)**:
   - Home page (`/`) allows creating/joining rooms
   - Game page (`/game/[roomId]`) connects via Socket.io
   - Game component manages UI and user interactions
   - Real-time updates via Socket.io events

## Game Logic

- **Turn Management**: Server enforces turn-based gameplay
- **Win Detection**: Checks all 8 winning patterns (3 rows, 3 columns, 2 diagonals)
- **Draw Detection**: Detects when all cells are filled with no winner
- **Room Management**: Supports multiple concurrent game rooms
- **Player Management**: Automatically handles player disconnections

## Environment Variables

Create a `.env.local` file if you want to customize the Socket.io server URL:

```
NEXT_PUBLIC_SOCKET_URL=http://localhost:3000
```

## Production Build

To build for production:

```bash
npm run build
npm start
```

## License

MIT

