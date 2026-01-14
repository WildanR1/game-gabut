"use client";

import { FaFlag, FaClock } from "react-icons/fa6";
import { useGameStore } from "@/lib/store";
import { Timer } from "./Timer";

export function GameStatus() {
  const { mineCount } = useGameStore();

  return (
    <div className="flex justify-between items-center mb-6 p-4 bg-gray-100 rounded-lg border border-gray-200">
      {/* Bombs Remaining */}
      <div className="flex items-center gap-3">
        <FaFlag className="text-xl text-red-500" />
        <div>
          <p className="text-xs text-gray-600 uppercase tracking-wide">Bombs</p>
          <p className="text-2xl font-bold text-gray-900">{mineCount}</p>
        </div>
      </div>

      {/* Timer */}
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-xs text-gray-600 uppercase tracking-wide">Time</p>
          <Timer />
        </div>
        <FaClock className="text-xl text-blue-600" />
      </div>
    </div>
  );
}
