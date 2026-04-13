import { cn } from "../../lib/utils";

type GridData = {
  grid: string[][];
};

export function LetterGrid({ grid }: GridData) {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;

  return (
    <div className="inline-block w-fit border-8">
      <div
        className="grid"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 2.25rem))` }}
        aria-label={`Letter grid ${rows} by ${cols}`}
      >
        {grid.flatMap((row, r) =>
          row.map((cell, c) => {
            const value = String(cell ?? "").trim(); // treat " " as empty
            const isEmpty = value.length === 0;

            return (
              <div
                key={`${r}-${c}`}
                className={cn(
                  "flex h-9 w-9 items-center justify-center text-sm font-semibold border border-black",
                  isEmpty ? "bg-black" : "bg-white text-slate-900",
                )}
              >
                {isEmpty ? "\u00A0" : value}
              </div>
            );
          }),
        )}
      </div>
    </div>
  );
}
