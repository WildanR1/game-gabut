"use client";

import { useGameStore } from "@/lib/store";
import { Cell } from "./Cell";

export function Grid() {
  const { grid } = useGameStore();

  return (
    <div className="flex justify-center">
      <div
        className="bg-gray-300 border-2 border-gray-300 rounded"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(10, minmax(0, 1fr))`,
          overflow: "hidden",
        }}
      >
        {grid.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <Cell
              key={`${rowIndex}-${colIndex}`}
              cell={cell}
              row={rowIndex}
              col={colIndex}
            />
          )),
        )}
      </div>
    </div>
  );
}
