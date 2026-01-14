"use client";

import { useGameStore } from "@/lib/store";

export function Controls() {
  const { resetGame } = useGameStore();

  return (
    <div className="flex gap-3 justify-center">
      <button
        onClick={resetGame}
        className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 active:scale-95 transition-all shadow-md"
      >
        New Game
      </button>
    </div>
  );
}
