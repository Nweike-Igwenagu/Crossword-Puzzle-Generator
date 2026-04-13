from typing import List

from src.entities.crossword import Crossword
from src.entities.placement import Placement
from src.constants import DIRS
import random


def generate_candidates(cw: Crossword, word: str) -> List[Placement]:
    """Generate plausible placements for a word.
    Strategy:
      - If grid empty: place near center in either direction.
      - Else: try to CROSS existing letters by matching each letter with same letter on grid.
    """
    candidates: List[Placement] = []
    word = word.upper()

    if cw.is_empty():
        center_r = cw.rows // 2
        center_c = cw.cols // 2
        # Try both directions centered
        for direction in ("ACROSS", "DOWN"):
            dr, dc = DIRS[direction]
            start_r = center_r - dr * (len(word) // 2)
            start_c = center_c - dc * (len(word) // 2)
            candidates.append(Placement(word, start_r, start_c, direction))
        # Also a few random offsets around center to increase chance
        for _ in range(8):
            direction = random.choice(["ACROSS", "DOWN"])
            dr, dc = DIRS[direction]
            start_r = center_r - dr * (len(word) // 2) + random.randint(-2, 2)
            start_c = center_c - dc * (len(word) // 2) + random.randint(-2, 2)
            candidates.append(Placement(word, start_r, start_c, direction))
        return candidates

    letter_pos = cw.letters_positions()
    for i, ch in enumerate(word):
        if ch not in letter_pos:
            continue
        for rr, cc in letter_pos[ch]:
            # If we want word[i] to land on (rr,cc), compute start for each direction
            # ACROSS: start = (rr, cc - i)
            candidates.append(Placement(word, rr, cc - i, "ACROSS"))
            # DOWN: start = (rr - i, cc)
            candidates.append(Placement(word, rr - i, cc, "DOWN"))

    # Deduplicate (many repeats)
    uniq = {}
    for p in candidates:
        uniq[(p.r, p.c, p.direction)] = p
    return list(uniq.values())
