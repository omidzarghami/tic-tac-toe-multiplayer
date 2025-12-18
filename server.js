const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');
const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = process.env.PORT || 3000;

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

// Store game states by room ID
const gameStates = {};

app.prepare().then(() => {
  const expressApp = express();
  const server = createServer(expressApp);
  const io = new Server(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  // Handle all Next.js routes
  expressApp.all('*', (req, res) => {
    return handle(req, res);
  });

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Join room
    socket.on('join-room', (roomId) => {
      socket.join(roomId);
      
      // Initialize game state if room doesn't exist
      if (!gameStates[roomId]) {
        gameStates[roomId] = {
          board: Array(9).fill(null),
          currentPlayer: 'X',
          players: [],
          gameStatus: 'waiting', // 'waiting', 'playing', 'finished'
          winner: null,
        };
      }

      // Add player to room if not full
      if (gameStates[roomId].players.length < 2) {
        const playerSymbol = gameStates[roomId].players.length === 0 ? 'X' : 'O';
        gameStates[roomId].players.push({
          id: socket.id,
          symbol: playerSymbol,
        });
        
        socket.emit('player-assigned', {
          symbol: playerSymbol,
          playerNumber: gameStates[roomId].players.length,
        });

        // Start game if 2 players
        if (gameStates[roomId].players.length === 2) {
          gameStates[roomId].gameStatus = 'playing';
          io.to(roomId).emit('game-started', gameStates[roomId]);
        }
      } else {
        socket.emit('room-full');
      }

      // Send current game state to newly joined player
      socket.emit('game-state', gameStates[roomId]);
      
      // Notify others in the room
      socket.to(roomId).emit('player-joined', {
        playerCount: gameStates[roomId].players.length,
      });
    });

    // Handle moves
    socket.on('make-move', (data) => {
      const { roomId, index } = data;
      const gameState = gameStates[roomId];

      if (!gameState || gameState.gameStatus !== 'playing') {
        socket.emit('move-error', { message: 'Game is not in playing state' });
        return;
      }

      // Check if it's the player's turn
      const player = gameState.players.find((p) => p.id === socket.id);
      if (!player || player.symbol !== gameState.currentPlayer) {
        socket.emit('move-error', { message: 'Not your turn' });
        return;
      }

      // Check if cell is already occupied
      if (gameState.board[index] !== null) {
        socket.emit('move-error', { message: 'Cell already occupied' });
        return;
      }

      // Make the move
      gameState.board[index] = gameState.currentPlayer;

      // Check for winner
      const winner = checkWinner(gameState.board);
      if (winner) {
        gameState.gameStatus = 'finished';
        gameState.winner = winner;
      } else if (gameState.board.every((cell) => cell !== null)) {
        // Draw
        gameState.gameStatus = 'finished';
        gameState.winner = 'draw';
      } else {
        // Switch turns
        gameState.currentPlayer = gameState.currentPlayer === 'X' ? 'O' : 'X';
      }

      // Broadcast updated game state to all players in the room
      io.to(roomId).emit('game-state-update', gameState);
    });

    // Handle game reset
    socket.on('reset-game', (roomId) => {
      const gameState = gameStates[roomId];
      if (gameState) {
        gameState.board = Array(9).fill(null);
        gameState.currentPlayer = 'X';
        gameState.gameStatus = 'playing';
        gameState.winner = null;
        
        io.to(roomId).emit('game-state-update', gameState);
      }
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
      
      // Remove player from all rooms
      Object.keys(gameStates).forEach((roomId) => {
        const gameState = gameStates[roomId];
        const playerIndex = gameState.players.findIndex((p) => p.id === socket.id);
        
        if (playerIndex !== -1) {
          gameState.players.splice(playerIndex, 1);
          
          // Reset game if player leaves
          if (gameState.players.length < 2) {
            gameState.board = Array(9).fill(null);
            gameState.currentPlayer = 'X';
            gameState.gameStatus = 'waiting';
            gameState.winner = null;
            
            io.to(roomId).emit('player-left', {
              playerCount: gameState.players.length,
            });
            io.to(roomId).emit('game-state-update', gameState);
          }
        }
      });
    });
  });

  server.listen(port, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});

// Helper function to check for winner
function checkWinner(board) {
  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6], // diagonals
  ];

  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }

  return null;
}

