from __future__ import annotations

from typing import List, Tuple, Dict

from src.entities.placement import Placement
from src.constants import BLOCK, EMPTY


class Crossword:
    def __init__(self, rows: int, cols: int):
        self.rows = rows
        self.cols = cols
        self.grid = [[EMPTY for _ in range(cols)] for _ in range(rows)]
        self.placements: List[Placement] = []

    def copy(self) -> "Crossword":
        cw = Crossword(self.rows, self.cols)
        cw.grid = [row[:] for row in self.grid]
        cw.placements = self.placements[:]
        return cw

    def in_bounds(self, r: int, c: int) -> bool:
        return 0 <= r < self.rows and 0 <= c < self.cols

    def get(self, r: int, c: int) -> str:
        return self.grid[r][c]

    def set(self, r: int, c: int, ch: str) -> None:
        self.grid[r][c] = ch

    def render(self) -> str:
        return "\n".join("".join(row) for row in self.grid)

    def render_pretty(self) -> str:
        # Convert EMPTY to spaces for nicer printing
        out = []
        for r in range(self.rows):
            line = []
            for c in range(self.cols):
                ch = self.grid[r][c]
                line.append(" " if ch == EMPTY else ch)
            out.append("".join(line))
        return "\n".join(out)

    def letters_positions(self) -> Dict[str, List[Tuple[int, int]]]:
        """Map letter -> all grid positions containing that letter."""
        pos: Dict[str, List[Tuple[int, int]]] = {}
        for r in range(self.rows):
            for c in range(self.cols):
                ch = self.grid[r][c]
                if ch not in (EMPTY, BLOCK):
                    pos.setdefault(ch, []).append((r, c))
        return pos

    def is_empty(self) -> bool:
        return all(
            self.grid[r][c] == EMPTY for r in range(self.rows) for c in range(self.cols)
        )
