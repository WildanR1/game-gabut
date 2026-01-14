"use client";

import { useEffect } from "react";
import { motion } from "motion/react";
import { useGameStore } from "@/lib/store";

export function Timer() {
  const { isGameStarted, gameStatus, elapsedTime, setElapsedTime } =
    useGameStore();

  useEffect(() => {
    // Only run timer if game started and not finished
    if (!isGameStarted || gameStatus !== null) return;

    const interval = setInterval(() => {
      setElapsedTime(elapsedTime + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isGameStarted, gameStatus, elapsedTime, setElapsedTime]);

  // Format time: MM:SS
  const minutes = Math.floor(elapsedTime / 60);
  const seconds = elapsedTime % 60;
  const timeString = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

  return (
    <motion.p
      className="text-lg font-bold text-gray-900 font-mono"
      key={elapsedTime}
      initial={{ scale: 1 }}
      animate={{ scale: [1, 1.1, 1] }}
      transition={{ duration: 0.3 }}
    >
      {timeString}
    </motion.p>
  );
}
