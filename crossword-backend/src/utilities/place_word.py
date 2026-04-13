from typing import List, Tuple

from src.entities.crossword import Crossword
from src.entities.placement import Placement
from src.constants import DIRS


def place_word(cw: Crossword, placement: Placement) -> List[Tuple[int, int, str]]:
    """Place a word and return the list of modified cells (for undo)."""
    dr, dc = DIRS[placement.direction]
    changes: List[Tuple[int, int, str]] = []
    for i, ch in enumerate(placement.word):
        rr = placement.r + dr * i
        cc = placement.c + dc * i
        old = cw.get(rr, cc)
        if old != ch:
            changes.append((rr, cc, old))
            cw.set(rr, cc, ch)
    cw.placements.append(placement)
    return changes
