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
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-900 mb-2">Minesweeper</h1>
          <p className="text-gray-600 text-sm">
            Left click to reveal, Right click to flag
          </p>
        </div>

        {/* Main Game Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          {/* Game Status */}
          <GameStatus />

          {/* Game Grid */}
          <div className="mb-6">
            <Grid />
          </div>

          {/* Controls */}
          <Controls />
        </div>
      </div>

      <GameModal />
    </div>
  );
}
