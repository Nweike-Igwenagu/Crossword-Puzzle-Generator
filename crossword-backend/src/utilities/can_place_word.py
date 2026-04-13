from src.entities.crossword import Crossword
from src.constants import BLOCK, DIRS, EMPTY, cell_is_letter


def can_place_word(cw: Crossword, word: str, r: int, c: int, direction: str) -> bool:
    """Check if word can be placed at (r,c) without conflicts.
    Rules (simplified but solid for assignments):
      - Letters must match existing letters if overlapping.
      - Can't run off grid.
      - The cell before and after the word (in the word direction) must be EMPTY or out of bounds.
      - For each letter cell, perpendicular neighbors cannot create side-by-side touching
        unless it's a legitimate crossing at that cell (i.e., the cell itself overlaps a letter).
        Here we enforce: if the current cell is EMPTY (new letter), then perpendicular neighbors
        must not be letters (prevents adjacent parallel words without crossing).
    """
    dr, dc = DIRS[direction]
    L = len(word)

    # 1) bounds
    end_r = r + dr * (L - 1)
    end_c = c + dc * (L - 1)
    if not cw.in_bounds(r, c) or not cw.in_bounds(end_r, end_c):
        return False

    # 2) preceding / trailing cell must be empty/out
    prev_r, prev_c = r - dr, c - dc
    if cw.in_bounds(prev_r, prev_c) and cell_is_letter(cw.get(prev_r, prev_c)):
        return False
    next_r, next_c = end_r + dr, end_c + dc
    if cw.in_bounds(next_r, next_c) and cell_is_letter(cw.get(next_r, next_c)):
        return False

    # 3) per-cell checks
    for i, ch in enumerate(word):
        rr = r + dr * i
        cc = c + dc * i
        existing = cw.get(rr, cc)

        if existing == BLOCK:
            return False
        if existing != EMPTY and existing != ch:
            return False

        # perpendicular adjacency rule:
        # if we are writing into an EMPTY cell (new letter), then perpendicular neighbors
        # must not be letters (avoid side-by-side words).
        if existing == EMPTY:
            if direction == "ACROSS":
                up = (rr - 1, cc)
                down = (rr + 1, cc)
                if cw.in_bounds(*up) and cell_is_letter(cw.get(*up)):
                    return False
                if cw.in_bounds(*down) and cell_is_letter(cw.get(*down)):
                    return False
            else:  # DOWN
                left = (rr, cc - 1)
                right = (rr, cc + 1)
                if cw.in_bounds(*left) and cell_is_letter(cw.get(*left)):
                    return False
                if cw.in_bounds(*right) and cell_is_letter(cw.get(*right)):
                    return False

    return True
