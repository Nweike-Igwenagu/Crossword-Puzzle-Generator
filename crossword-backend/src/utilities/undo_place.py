from typing import List, Tuple

from src.entities.crossword import Crossword


def undo_place(cw: Crossword, changes: List[Tuple[int, int, str]]) -> None:
    # remove last placement
    cw.placements.pop()
    # revert cells
    for r, c, old in changes:
        cw.set(r, c, old)
