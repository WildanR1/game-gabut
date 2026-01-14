import { create } from "zustand";
import { GameState, GameStatus } from "../types";
import {
  initializeGame,
  revealCell,
  toggleFlag,
  checkWin,
  autoRevealAdjacent,
  revealAllMines,
} from "../utils";

interface GameStore extends GameState {
  // Actions
  resetGame: () => void;
  handleCellClick: (row: number, col: number) => void;
  handleCellRightClick: (row: number, col: number) => void;
  setElapsedTime: (time: number) => void;
  showGameModal: () => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  // Initial state
  grid: [],
  gameStatus: null,
  mineCount: 10,
  totalCells: 100,
  elapsedTime: 0,
  isGameStarted: false,
  showModal: false,

  // Initialize game on first load
  resetGame: () => {
    const newGrid = initializeGame(10, 10, 10);
    set({
      grid: newGrid,
      gameStatus: null,
      mineCount: 10,
      elapsedTime: 0,
      isGameStarted: false,
      showModal: false,
    });
  },

  // Set elapsed time (called by timer)
  setElapsedTime: (time: number) => {
    set({ elapsedTime: time });
  },

  // Show game modal (after delay)
  showGameModal: () => {
    set({ showModal: true });
  },

  // Handle left click (reveal unrevealed, or auto-reveal if already revealed)
  handleCellClick: (row: number, col: number) => {
    const { grid, gameStatus, isGameStarted } = get();

    // Don't allow actions if game is finished
    if (gameStatus !== null) return;

    const newGrid = JSON.parse(JSON.stringify(grid)); // Deep copy

    // If cell is already revealed, try auto-reveal adjacent
    if (newGrid[row][col].isRevealed) {
      const result = autoRevealAdjacent(newGrid, row, col);

      // If wrong flag placed, game over
      if (result === "lost") {
        revealAllMines(newGrid);
        set({
          grid: newGrid,
          gameStatus: "lost",
        });

        // Delay modal 1 second
        setTimeout(() => {
          get().showGameModal();
        }, 1000);

        return;
      }

      // Check if won after auto-reveal
      const won = checkWin(newGrid);
      set({
        grid: newGrid,
        gameStatus: won ? "won" : null,
      });

      // Show modal if won
      if (won) {
        get().showGameModal();
      }

      return;
    }

    // If cell is not revealed
    // Don't reveal if flagged
    if (newGrid[row][col].isFlagged) return;

    // Start timer on first reveal
    if (!isGameStarted) {
      set({ isGameStarted: true });
    }

    // If clicked on mine, game over
    if (newGrid[row][col].isMine) {
      newGrid[row][col].isRevealed = true;
      revealAllMines(newGrid);
      set({
        grid: newGrid,
        gameStatus: "lost",
      });

      // Delay modal 1 second
      setTimeout(() => {
        get().showGameModal();
      }, 1000);

      return;
    }

    // Reveal cell (with flood fill if needed)
    revealCell(newGrid, row, col);

    // Check if won
    const won = checkWin(newGrid);
    set({
      grid: newGrid,
      gameStatus: won ? "won" : null,
    });

    // Show modal if won
    if (won) {
      get().showGameModal();
    }
  },

  // Handle right click (flag)
  handleCellRightClick: (row: number, col: number) => {
    const { grid, gameStatus, mineCount } = get();

    // Don't allow actions if game is finished
    if (gameStatus !== null) return;

    // Can only flag unrevealed cells
    if (grid[row][col].isRevealed) return;

    const newGrid = JSON.parse(JSON.stringify(grid)); // Deep copy
    const wasAlreadyFlagged = newGrid[row][col].isFlagged;

    toggleFlag(newGrid, row, col);

    // Update mineCount: decrease when flag placed, increase when flag removed
    const newMineCount = wasAlreadyFlagged ? mineCount + 1 : mineCount - 1;

    set({
      grid: newGrid,
      mineCount: newMineCount,
    });
  },
}));
