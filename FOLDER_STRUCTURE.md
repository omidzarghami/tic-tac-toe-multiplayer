# Project Folder Structure

```
tic-tac-toe-multiplayer/
├── app/                          # Next.js App Router directory
│   ├── game/
│   │   └── [roomId]/            # Dynamic route for game rooms
│   │       └── page.tsx         # Game page component with Socket.io connection
│   ├── globals.css              # Global styles with Tailwind CSS imports
│   ├── layout.tsx               # Root layout component
│   └── page.tsx                 # Home page (create/join room)
│
├── components/                   # React components
│   └── TicTacToeGame.tsx        # Main game component with UI and game logic
│
├── public/                       # Static assets (created automatically by Next.js)
│
├── node_modules/                 # Dependencies (generated after npm install)
│
├── .next/                        # Next.js build output (generated)
│
├── server.js                     # Express + Socket.io server
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
├── next.config.js                # Next.js configuration
├── tailwind.config.js            # Tailwind CSS configuration
├── postcss.config.js             # PostCSS configuration
├── .gitignore                    # Git ignore rules
├── README.md                     # Project documentation
└── FOLDER_STRUCTURE.md           # This file

```

## Key Files Explained

### Server-Side (`server.js`)
- Express server integrated with Next.js
- Socket.io server for real-time communication
- Game state management (in-memory storage)
- Room management and player handling
- Turn validation and winner detection logic

### Client-Side Components

**`app/page.tsx`** - Home page
- Create new game room
- Join existing room by ID
- Room URL sharing

**`app/game/[roomId]/page.tsx`** - Game page
- Socket.io client connection
- Room joining logic
- Error handling for full rooms

**`components/TicTacToeGame.tsx`** - Main game component
- Game board UI (3x3 grid)
- Turn indicators
- Win/draw detection display
- Reset functionality
- Room URL copying

### Configuration Files

**`next.config.js`** - Next.js settings
**`tailwind.config.js`** - Tailwind CSS customization
**`tsconfig.json`** - TypeScript compiler options
**`package.json`** - Project dependencies and scripts

