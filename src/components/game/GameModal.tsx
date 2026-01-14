"use client";

import { FaTrophy, FaSkull, FaClock } from "react-icons/fa6";
import { motion } from "motion/react";
import { useGameStore } from "@/lib/store";
import { modalAnimations } from "@/lib/motion";

export function GameModal() {
  const { gameStatus, elapsedTime, resetGame, showModal } = useGameStore();

  if (!showModal || gameStatus === null) return null;

  const isWon = gameStatus === "won";
  const title = isWon ? "You Won!" : "Game Over!";
  const icon = isWon ? (
    <motion.div
      animate={modalAnimations.trophyShake.animate}
      transition={modalAnimations.trophyShake.transition}
    >
      <FaTrophy className="text-6xl text-yellow-500" />
    </motion.div>
  ) : (
    <motion.div
      animate={modalAnimations.skullRotate.animate}
      transition={modalAnimations.skullRotate.transition}
    >
      <FaSkull className="text-6xl text-red-600" />
    </motion.div>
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
    <motion.div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className={`${bgColor} ${borderColor} border-2 rounded-2xl shadow-lg p-8 max-w-sm w-full text-center`}
        initial={modalAnimations.slideUp.initial}
        animate={modalAnimations.slideUp.animate}
        transition={{
          duration: 0.4,
          type: "spring",
          stiffness: 300,
          damping: 30,
        }}
      >
        <div className="flex justify-center mb-4">{icon}</div>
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
      </motion.div>
    </motion.div>
  );
}
