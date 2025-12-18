'use client';

import { useEffect, useState } from 'react';
import { Socket } from 'socket.io-client';
import { RotateCcw, X, Circle, Copy, Check } from 'lucide-react';

interface GameState {
  board: (string | null)[];
  currentPlayer: 'X' | 'O';
  players: Array<{ id: string; symbol: string }>;
  gameStatus: 'waiting' | 'playing' | 'finished';
  winner: string | null;
}

interface TicTacToeGameProps {
  socket: Socket;
  roomId: string;
}

export default function TicTacToeGame({ socket, roomId }: TicTacToeGameProps) {
  const [gameState, setGameState] = useState<GameState>({
    board: Array(9).fill(null),
    currentPlayer: 'X',
    players: [],
    gameStatus: 'waiting',
    winner: null,
  });
  const [mySymbol, setMySymbol] = useState<string | null>(null);
  const [playerNumber, setPlayerNumber] = useState<number>(0);
  const [moveError, setMoveError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Listen for player assignment
    socket.on('player-assigned', (data: { symbol: string; playerNumber: number }) => {
      setMySymbol(data.symbol);
      setPlayerNumber(data.playerNumber);
    });

    // Listen for game state updates
    socket.on('game-state', (state: GameState) => {
      setGameState(state);
    });

    socket.on('game-started', (state: GameState) => {
      setGameState(state);
    });

    socket.on('game-state-update', (state: GameState) => {
      setGameState(state);
      setMoveError(null);
    });

    // Listen for move errors
    socket.on('move-error', (data: { message: string }) => {
      setMoveError(data.message);
      setTimeout(() => setMoveError(null), 3000);
    });

    // Listen for player joined/left events
    socket.on('player-joined', (data: { playerCount: number }) => {
      console.log(`Players in room: ${data.playerCount}`);
    });

    socket.on('player-left', (data: { playerCount: number }) => {
      console.log(`Players in room: ${data.playerCount}`);
    });

    return () => {
      socket.off('player-assigned');
      socket.off('game-state');
      socket.off('game-started');
      socket.off('game-state-update');
      socket.off('move-error');
      socket.off('player-joined');
      socket.off('player-left');
    };
  }, [socket]);

  const handleCellClick = (index: number) => {
    if (
      gameState.gameStatus !== 'playing' ||
      gameState.currentPlayer !== mySymbol ||
      gameState.board[index] !== null
    ) {
      return;
    }

    socket.emit('make-move', { roomId, index });
  };

  const handleReset = () => {
    socket.emit('reset-game', roomId);
  };

  const copyRoomUrl = () => {
    const url = `${window.location.origin}/game/${roomId}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isMyTurn = gameState.currentPlayer === mySymbol;
  const canMove = gameState.gameStatus === 'playing' && isMyTurn;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 mb-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Tic-Tac-Toe</h1>
              <p className="text-gray-600">Room: {roomId}</p>
            </div>
            <button
              onClick={copyRoomUrl}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-sm font-medium"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy URL
                </>
              )}
            </button>
          </div>

          {/* Game Status */}
          <div className="space-y-2">
            {gameState.gameStatus === 'waiting' && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-yellow-800 font-medium">
                  Waiting for another player to join...
                </p>
              </div>
            )}

            {gameState.gameStatus === 'playing' && (
              <div className={`rounded-lg p-3 ${isMyTurn ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-200'}`}>
                <p className={`font-medium ${isMyTurn ? 'text-green-800' : 'text-gray-600'}`}>
                  {isMyTurn ? (
                    <>🎯 Your turn! ({mySymbol})</>
                  ) : (
                    <>⏳ Waiting for opponent ({gameState.currentPlayer})</>
                  )}
                </p>
              </div>
            )}

            {gameState.gameStatus === 'finished' && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-blue-800 font-bold text-lg">
                  {gameState.winner === 'draw' ? (
                    '🤝 It\'s a Draw!'
                  ) : gameState.winner === mySymbol ? (
                    '🎉 You Won!'
                  ) : (
                    '😔 You Lost!'
                  )}
                </p>
              </div>
            )}

            {moveError && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-red-800 text-sm">{moveError}</p>
              </div>
            )}
          </div>
        </div>

        {/* Game Board */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 mb-4">
          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
            {gameState.board.map((cell, index) => (
              <button
                key={index}
                onClick={() => handleCellClick(index)}
                disabled={!canMove || cell !== null}
                className={`
                  aspect-square text-6xl font-bold rounded-xl transition-all duration-200
                  ${cell === null 
                    ? canMove 
                      ? 'bg-gray-100 hover:bg-gray-200 active:scale-95 cursor-pointer' 
                      : 'bg-gray-50 cursor-not-allowed'
                    : 'bg-white shadow-md cursor-not-allowed'
                  }
                  ${cell === 'X' ? 'text-blue-600' : cell === 'O' ? 'text-red-600' : ''}
                  flex items-center justify-center
                `}
              >
                {cell === 'X' ? (
                  <X className="w-16 h-16 stroke-[4]" />
                ) : cell === 'O' ? (
                  <Circle className="w-16 h-16 stroke-[4]" />
                ) : null}
              </button>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-2xl shadow-2xl p-6">
          <div className="flex justify-center gap-4">
            <button
              onClick={handleReset}
              disabled={gameState.gameStatus === 'waiting'}
              className={`
                flex items-center gap-2 px-6 py-3 rounded-lg font-semibold
                transition-colors duration-200
                ${gameState.gameStatus === 'waiting'
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg'
                }
              `}
            >
              <RotateCcw className="w-5 h-5" />
              Reset Game
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

