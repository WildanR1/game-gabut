"use client";

import { FaFlag, FaClock } from "react-icons/fa6";
import { useGameStore } from "@/lib/store";
import { Timer } from "./Timer";

export function GameStatus() {
  const { mineCount } = useGameStore();

  return (
    <div className="flex justify-center items-center gap-8 mb-6 p-4 bg-gray-200 rounded-md">
      {/* Bombs Remaining */}
      <div className="flex items-center gap-2">
        <FaFlag className="text-2xl text-red-600" />
        <span className="text-2xl font-bold text-gray-900">{mineCount}</span>
      </div>

      {/* Timer */}
      <div className="flex items-center gap-2">
        <FaClock className="text-2xl text-blue-600" />
        <Timer />
      </div>
    </div>
  );
}
