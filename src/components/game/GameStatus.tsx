"use client";

import { FaFlag, FaClock } from "react-icons/fa6";
import { useGameStore } from "@/lib/store";
import { Timer } from "./Timer";

export function GameStatus() {
  const { mineCount } = useGameStore();

  return (
    <div className="grid grid-cols-3 mb-6 p-4 bg-gray-100 rounded-lg border border-gray-200">
      <div>Level</div>

      <div className="flex justify-center items-center gap-1">
        <FaFlag className="text-2xl text-red-500" />
        <p className="text-lg font-bold text-gray-900">{mineCount}</p>
      </div>

      {/* Timer */}
      <div className="flex justify-end gap-3">
        <div className="flex items-center gap-1">
          <FaClock className="text-2xl text-blue-600" />
          <Timer />
        </div>
      </div>
    </div>
  );
}
