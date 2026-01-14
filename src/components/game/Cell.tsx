"use client";

import { useRef } from "react";
import { FaBomb, FaFlag } from "react-icons/fa6";
import { Grid } from "@/lib/types";
import { useGameStore } from "@/lib/store";

interface CellProps {
  cell: Grid[0][0];
  row: number;
  col: number;
}

export function Cell({ cell, row, col }: CellProps) {
  const { handleCellClick, handleCellRightClick, handleCellDoubleClick } =
    useGameStore();
  const clickCountRef = useRef(0);
  const clickTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = () => {
    clickCountRef.current += 1;

    if (clickCountRef.current === 1) {
      clickTimeoutRef.current = setTimeout(() => {
        handleCellClick(row, col);
        clickCountRef.current = 0;
      }, 300);
    } else if (clickCountRef.current === 2) {
      if (clickTimeoutRef.current !== null) {
        clearTimeout(clickTimeoutRef.current);
      }
      handleCellDoubleClick(row, col);
      clickCountRef.current = 0;
    }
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
    "w-8 h-8 flex items-center justify-center cursor-pointer font-bold text-sm border-2 transition-all duration-75";

  // Unrevealed cell styling
  if (!isRevealed) {
    baseStyles +=
      " bg-gray-300 border-gray-400 hover:bg-gray-350 active:bg-gray-350";
  }
  // Revealed cell styling
  else {
    baseStyles += " bg-gray-100 border-gray-200";

    // Mine revealed
    if (isMine) {
      baseStyles += " bg-red-500 text-white";
    }
    // Safe cell with adjacent mines
    else if (adjacentMines > 0) {
      const colorMap: { [key: number]: string } = {
        1: "text-blue-600",
        2: "text-green-600",
        3: "text-red-600",
        4: "text-blue-800",
        5: "text-red-800",
        6: "text-cyan-600",
        7: "text-black",
        8: "text-gray-600",
      };
      baseStyles += ` ${colorMap[adjacentMines] || "text-gray-600"}`;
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
