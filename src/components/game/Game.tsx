"use client";

import { useEffect } from "react";
import { useGameStore } from "@/lib/store";
import { Grid } from "./Grid";
import { GameStatus } from "./GameStatus";
import { Controls } from "./Controls";
import { GameModal } from "./GameModal";

export function Game() {
  const { resetGame } = useGameStore();

  // Initialize game on mount
  useEffect(() => {
    resetGame();
  }, [resetGame]);

  return (
    <div className="min-h-screen bg-linier-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-2 text-gray-800">
          Minesweeper
        </h1>
        <p className="text-center text-gray-600 text-sm mb-6">
          Left click to reveal, Right click to flag, Double click number to
          chord
        </p>

        <GameStatus />
        <Grid />
        <Controls />
      </div>

      <GameModal />
    </div>
  );
}
