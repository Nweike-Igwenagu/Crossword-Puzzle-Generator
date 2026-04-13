type GridData = {
  grid: string[][];
};

export function LetterGrid({ grid }: GridData) {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;

  return (
    <div className="inline-block">
      <div
        className="grid gap-1"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 2.25rem))`,
        }}
        aria-label={`Letter grid ${rows} by ${cols}`}
      >
        {grid.flatMap((row, r) =>
          row.map((cell, c) => {
            const value = (cell ?? "").trim(); // treat " " as empty
            const isEmpty = value.length === 0;

            return (
              <div
                key={`${r}-${c}`}
                className={[
                  "flex h-9 w-9 items-center justify-center rounded  text-sm font-semibold",
                  isEmpty
                    ? "text-slate-300"
                    : "border-slate-300 border bg-white text-slate-900",
                ].join(" ")}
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
