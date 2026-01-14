"use client";

import { FaBomb, FaFlag } from "react-icons/fa6";
import { Grid } from "@/lib/types";
import { useGameStore } from "@/lib/store";

interface CellProps {
  cell: Grid[0][0];
  row: number;
  col: number;
}

export function Cell({ cell, row, col }: CellProps) {
  const { handleCellClick, handleCellRightClick } = useGameStore();

  const handleClick = () => {
    handleCellClick(row, col);
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    handleCellRightClick(row, col);
  };

  // Determine cell appearance
  const isRevealed = cell.isRevealed;
  const isFlagged = cell.isFlagged;
  const isMine = cell.isMine;
  const adjacentMines = cell.adjacentMines;

  // Base styles
  let baseStyles =
    "w-10 h-10 flex items-center justify-center cursor-pointer font-bold text-sm rounded border-2 border-gray-300 transition-all duration-100 active:scale-95";

  // Unrevealed cell styling
  if (!isRevealed) {
    baseStyles += " bg-white hover:bg-gray-100 border-2 border-gray-300";
  }
  // Revealed cell styling
  else {
    baseStyles += " border-2 border-gray-300";

    // Mine revealed
    if (isMine) {
      baseStyles += " bg-red-100 text-red-700";
    }
    // Safe cell with adjacent mines
    else if (adjacentMines > 0) {
      baseStyles += " bg-gray-200";
      const colorMap: { [key: number]: string } = {
        1: "text-blue-600",
        2: "text-green-600",
        3: "text-red-600",
        4: "text-blue-800",
        5: "text-red-800",
        6: "text-cyan-600",
        7: "text-gray-900",
        8: "text-gray-700",
      };
      baseStyles += ` ${colorMap[adjacentMines] || "text-gray-700"}`;
    } else {
      baseStyles += " bg-gray-200 text-gray-300";
    }
  }

  return (
    <button
      className={baseStyles}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
    >
      {isRevealed && isMine && <FaBomb className="text-lg text-gray-900" />}
      {isRevealed && !isMine && adjacentMines > 0 && adjacentMines}
      {isFlagged && !isRevealed && <FaFlag className="text-sm text-red-600" />}
    </button>
  );
}
