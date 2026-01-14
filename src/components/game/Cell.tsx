"use client";

import { FaBomb, FaFlag } from "react-icons/fa6";
import { motion } from "motion/react";
import { Grid } from "@/lib/types";
import { useGameStore } from "@/lib/store";
import { cellAnimations } from "@/lib/motion";

interface CellProps {
  cell: Grid[0][0];
  row: number;
  col: number;
}

export function Cell({ cell, row, col }: CellProps) {
  const { handleCellClick, handleCellRightClick, pulsingCells } =
    useGameStore();
  const cellKey = `${row}-${col}`;
  const isPulsing = pulsingCells.has(cellKey);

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

  // Determine base background
  let bgColor = "";

  // Unrevealed cell styling
  if (!isRevealed) {
    bgColor = "bg-white hover:bg-gray-100";
  }
  // Revealed cell styling
  else {
    if (isMine) {
      bgColor = "bg-red-100";
    } else if (adjacentMines > 0) {
      bgColor = "bg-gray-200";
    } else {
      bgColor = "bg-gray-200";
    }
  }

  baseStyles += " border-2 border-gray-300 " + bgColor;

  // Add text color for revealed cells
  if (isRevealed && !isMine) {
    if (adjacentMines > 0) {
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
      baseStyles += " text-gray-300";
    }
  } else if (isRevealed && isMine) {
    baseStyles += " text-red-700";
  }

  return (
    <motion.button
      className={baseStyles}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
      initial={{ scale: 1 }}
      animate={
        isPulsing
          ? cellAnimations.adjacentPulse.animate
          : isRevealed && isMine
            ? cellAnimations.bombReveal.animate
            : isRevealed
              ? cellAnimations.reveal.animate
              : { scale: 1 }
      }
      transition={
        isPulsing
          ? cellAnimations.adjacentPulse.transition
          : isRevealed && isMine
            ? cellAnimations.bombReveal.transition
            : isRevealed
              ? cellAnimations.reveal.transition
              : {}
      }
      onAnimationComplete={() => {
        if (isPulsing) {
          // Animation complete
        }
      }}
    >
      {isRevealed && isMine && <FaBomb className="text-lg text-gray-900" />}
      {isRevealed && !isMine && adjacentMines > 0 && adjacentMines}
      {isFlagged && !isRevealed && <FaFlag className="text-sm text-red-600" />}
    </motion.button>
  );
}
