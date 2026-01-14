"use client";

import { useEffect } from "react";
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
    <p className="text-2xl font-bold text-gray-900 font-mono">{timeString}</p>
  );
}
