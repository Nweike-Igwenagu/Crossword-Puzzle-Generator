from src.entities.crossword import Crossword
from src.constants import BLOCK, EMPTY


def finalize_with_blocks(cw: Crossword) -> Crossword:
    """Turn all unused EMPTY cells into BLOCKs for 'crossword look'."""
    out = cw.copy()
    for r in range(out.rows):
        for c in range(out.cols):
            if out.get(r, c) == EMPTY:
                out.set(r, c, BLOCK)
    return out
