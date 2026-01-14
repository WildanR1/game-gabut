"use client";

import { FaTrophy, FaSkull, FaClock } from "react-icons/fa6";
import { useGameStore } from "@/lib/store";

export function GameModal() {
  const { gameStatus, elapsedTime, resetGame, showModal } = useGameStore();

  if (!showModal || gameStatus === null) return null;

  const isWon = gameStatus === "won";
  const title = isWon ? "You Won!" : "Game Over!";
  const icon = isWon ? (
    <FaTrophy className="text-6xl text-yellow-500 mb-4" />
  ) : (
    <FaSkull className="text-6xl text-red-600 mb-4" />
  );
  const bgColor = isWon ? "bg-green-50" : "bg-red-50";
  const borderColor = isWon ? "border-green-300" : "border-red-300";
  const buttonColor = isWon
    ? "bg-green-600 hover:bg-green-700"
    : "bg-red-600 hover:bg-red-700";

  // Format time: MM:SS
  const minutes = Math.floor(elapsedTime / 60);
  const seconds = elapsedTime % 60;
  const timeString = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div
        className={`${bgColor} ${borderColor} border-2 rounded-2xl shadow-lg p-8 max-w-sm w-full text-center`}
      >
        <div className="flex justify-center">{icon}</div>
        <h2 className="text-4xl font-bold mb-6 text-gray-900">{title}</h2>

        <div className="mb-8 flex items-center justify-center gap-3 bg-white rounded-lg p-4 border border-gray-200">
          <FaClock className="text-3xl text-blue-600" />
          <p className="text-4xl font-bold text-gray-900 font-mono">
            {timeString}
          </p>
        </div>

        <button
          onClick={resetGame}
          className={`w-full ${buttonColor} text-white font-semibold py-3 px-4 rounded-lg transition-all shadow-md active:scale-95`}
        >
          {isWon ? "Play Again" : "Try Again"}
        </button>
      </div>
    </div>
  );
}
