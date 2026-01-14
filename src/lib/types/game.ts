export type Cell = {
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  adjacentMines: number;
};

export type GameStatus = "won" | "lost";

export type Grid = Cell[][];

export type GameState = {
  grid: Grid;
  gameStatus: GameStatus | null;
  mineCount: number;
  totalCells: number;
  elapsedTime: number; // in seconds
  isGameStarted: boolean; // timer starts when true
  showModal: boolean; // untuk delay modal saat kalah
  pulsingCells: Set<string>; // track cells yang sedang pulse effect
};
