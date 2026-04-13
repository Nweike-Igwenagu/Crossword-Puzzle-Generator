import * as React from "react";
import { cn } from "@/lib/utils";

export type Cell = {
  letter: string | null; // solution letter (or null)
  isBlock: boolean;
};

export type Grid = Cell[][];

type Props = {
  grid: Grid;

  /** Size of each cell in px */
  cellSize?: number;

  /**
   * If true, users can type letters into the grid.
   * If false, it just displays the solution letters from `grid`.
   */
  editable?: boolean;
};

function normalizeLetter(input: string) {
  const ch = (input || "").toUpperCase().replace(/[^A-Z]/g, "");
  return ch.slice(0, 1);
}

export function CrosswordGrid({
  grid,
  cellSize = 44,
  editable = false,
}: Props) {
  const rows = grid.length;
  const cols = Math.max(...grid.map((r) => r.length));

  // user input (only used when editable=true)
  const [entries, setEntries] = React.useState<string[][]>(() =>
    grid.map((row) => row.map(() => "")),
  );

  function focusCell(r: number, c: number) {
    const el = document.querySelector<HTMLInputElement>(
      `input[data-cell="${r},${c}"]`,
    );
    el?.focus();
    el?.select();
  }

  return (
    <div
      className="inline-grid bg-white"
      style={{
        gridTemplateRows: `repeat(${rows}, ${cellSize}px)`,
        gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
      }}
    >
      {grid.map((row, r) =>
        row.map((cell, c) => {
          const isBlock = cell.isBlock;

          return (
            <div
              key={`${r}-${c}`}
              className={cn(
                "relative border border-zinc-900",
                isBlock && "bg-zinc-900",
              )}
              style={{ width: cellSize, height: cellSize }}
            >
              {isBlock ? null : editable ? (
                <input
                  data-cell={`${r},${c}`}
                  value={entries[r]?.[c] ?? ""}
                  onChange={(e) => {
                    const v = normalizeLetter(e.target.value);

                    setEntries((prev) => {
                      const next = prev.map((rr) => rr.slice());
                      next[r][c] = v;
                      return next;
                    });

                    // simple auto-advance to the right
                    if (v) {
                      let nc = c + 1;
                      while (nc < cols && grid[r][nc]?.isBlock) nc++;
                      if (nc < cols) focusCell(r, nc);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Backspace" && !(entries[r]?.[c] ?? "")) {
                      // go left if empty
                      let pc = c - 1;
                      while (pc >= 0 && grid[r][pc]?.isBlock) pc--;
                      if (pc >= 0) focusCell(r, pc);
                    }
                  }}
                  className={cn(
                    "h-full w-full bg-transparent text-center text-lg font-semibold uppercase outline-none",
                    "focus:ring-2 focus:ring-zinc-400",
                  )}
                  maxLength={1}
                  autoComplete="off"
                  spellCheck={false}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-lg font-semibold text-zinc-900">
                  {cell.letter ?? ""}
                </div>
              )}
            </div>
          );
        }),
      )}
    </div>
  );
}
