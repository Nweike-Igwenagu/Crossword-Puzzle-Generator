export type Direction = "across" | "down";

export type CrosswordPlacement = {
  id: string;
  clueNumber: number; // provided by backend, or computed server-side
  direction: Direction;
  row: number; // 0-based
  col: number; // 0-based
  answer: string; // e.g. "REACT"
  clue?: string; // optional for now
};

export type CrosswordApiResponse = {
  rows: number;
  cols: number;

  // placements define which cells are "active" (white) and what letters go there
  placements: CrosswordPlacement[];

  // optional metadata
  title?: string;
};
