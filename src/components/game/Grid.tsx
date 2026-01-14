"use client";

import { useGameStore } from "@/lib/store";
import { Cell } from "./Cell";

export function Grid() {
  const { grid } = useGameStore();

  return (
    <div className="flex justify-center">
      <div
        className="gap-0 bg-gray-400 p-1 rounded-md"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(10, minmax(0, 1fr))`,
          gap: "1px",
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
