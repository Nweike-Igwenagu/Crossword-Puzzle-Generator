export function keyOf(row: number, col: number) {
  return `${row},${col}`;
}

export function makeEmptyLetters(rows: number, cols: number) {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ""),
  );
}

// keep only A-Z, uppercase, max 1 char
export function normalizeLetter(input: string) {
  const ch = (input || "").toUpperCase().replace(/[^A-Z]/g, "");
  return ch.slice(0, 1);
}
