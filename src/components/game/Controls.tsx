"use client";

import { useGameStore } from "@/lib/store";

export function Controls() {
  const { resetGame } = useGameStore();

  return (
    <div className="flex gap-4 justify-center mt-6">
      <button
        onClick={resetGame}
        className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 active:bg-blue-800 transition-colors"
      >
        New Game
      </button>
    </div>
  );
}
