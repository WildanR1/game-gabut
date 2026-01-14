import { Grid } from "../types";

/**
 * Create empty grid
 */
function createEmptyGrid(rows: number, cols: number): Grid {
  const grid: Grid = [];
  for (let r = 0; r < rows; r++) {
    grid[r] = [];
    for (let c = 0; c < cols; c++) {
      grid[r][c] = {
        isMine: false,
        isRevealed: false,
        isFlagged: false,
        adjacentMines: 0,
      };
    }
  }
  return grid;
}

/**
 * Place mines randomly in grid
 */
function placeMinesRandomly(grid: Grid, mineCount: number): void {
  let placed = 0;
  const rows = grid.length;
  const cols = grid[0].length;

  while (placed < mineCount) {
    const row = Math.floor(Math.random() * rows);
    const col = Math.floor(Math.random() * cols);

    if (!grid[row][col].isMine) {
      grid[row][col].isMine = true;
      placed++;
    }
  }
}

/**
 * Calculate adjacent mines for each cell
 */
function calculateAdjacentMines(grid: Grid): void {
  const rows = grid.length;
  const cols = grid[0].length;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (!grid[row][col].isMine) {
        let count = 0;

        // Check 8 neighboring cells
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const newRow = row + dr;
            const newCol = col + dc;

            // Check boundaries
            if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols) {
              if (grid[newRow][newCol].isMine) {
                count++;
              }
            }
          }
        }

        grid[row][col].adjacentMines = count;
      }
    }
  }
}

/**
 * Initialize game - create grid with mines and calculate adjacent mines
 */
export function initializeGame(
  rows: number,
  cols: number,
  mineCount: number,
): Grid {
  const grid = createEmptyGrid(rows, cols);
  placeMinesRandomly(grid, mineCount);
  calculateAdjacentMines(grid);
  return grid;
}

/**
 * Reveal cell with flood fill for empty cells
 */
export function revealCell(grid: Grid, row: number, col: number): void {
  const rows = grid.length;
  const cols = grid[0].length;

  // Check boundaries
  if (row < 0 || row >= rows || col < 0 || col >= cols) return;

  const cell = grid[row][col];

  // Already revealed or flagged, skip
  if (cell.isRevealed || cell.isFlagged) return;

  // Reveal this cell
  cell.isRevealed = true;

  // If no adjacent mines, reveal neighbors (flood fill)
  if (cell.adjacentMines === 0) {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        revealCell(grid, row + dr, col + dc);
      }
    }
  }
}

/**
 * Toggle flag on cell
 */
export function toggleFlag(grid: Grid, row: number, col: number): void {
  // Can only flag unrevealed cells
  if (!grid[row][col].isRevealed) {
    grid[row][col].isFlagged = !grid[row][col].isFlagged;
  }
}

/**
 * Check if player won
 * Win condition: all non-mine cells are revealed
 */
export function checkWin(grid: Grid): boolean {
  const rows = grid.length;
  const cols = grid[0].length;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const cell = grid[row][col];
      // If non-mine but not revealed, not won yet
      if (!cell.isMine && !cell.isRevealed) {
        return false;
      }
    }
  }

  return true;
}

/**
 * Auto-reveal adjacent cells when flagged mines match the count
 * Returns 'lost' if a flagged cell is not a mine, otherwise null
 */
export function autoRevealAdjacent(
  grid: Grid,
  row: number,
  col: number,
): "lost" | null {
  const rows = grid.length;
  const cols = grid[0].length;
  const cell = grid[row][col];

  // Only work on revealed cells with adjacent mines
  if (!cell.isRevealed || cell.isMine || cell.adjacentMines === 0) {
    return null;
  }

  // Count flagged cells around this cell
  let flaggedCount = 0;
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const newRow = row + dr;
      const newCol = col + dc;

      if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols) {
        if (grid[newRow][newCol].isFlagged) {
          flaggedCount++;
        }
      }
    }
  }

  // Only proceed if flagged count matches adjacent mines count
  if (flaggedCount !== cell.adjacentMines) {
    return null;
  }

  // Check if all flagged cells are actually mines
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const newRow = row + dr;
      const newCol = col + dc;

      if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols) {
        const adjacentCell = grid[newRow][newCol];
        if (adjacentCell.isFlagged && !adjacentCell.isMine) {
          // Wrong flag placed!
          return "lost";
        }
      }
    }
  }

  // All flags are correct, reveal adjacent non-flagged cells
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const newRow = row + dr;
      const newCol = col + dc;

      if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols) {
        const adjacentCell = grid[newRow][newCol];
        if (!adjacentCell.isFlagged && !adjacentCell.isRevealed) {
          revealCell(grid, newRow, newCol);
        }
      }
    }
  }

  return null;
}

/**
 * Reveal all mines in grid (for game over)
 */
export function revealAllMines(grid: Grid): void {
  const rows = grid.length;
  const cols = grid[0].length;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (grid[row][col].isMine) {
        grid[row][col].isRevealed = true;
      }
    }
  }
}
