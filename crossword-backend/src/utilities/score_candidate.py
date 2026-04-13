from src.entities.crossword import Crossword
from src.entities.placement import Placement
from src.constants import DIRS, cell_is_letter


def score_candidate(cw: Crossword, p: Placement) -> int:
    """Heuristic: prefer more crossings and more filled neighbors (compactness)."""
    dr, dc = DIRS[p.direction]
    crossings = 0
    touching = 0
    for i, ch in enumerate(p.word):
        rr = p.r + dr * i
        cc = p.c + dc * i
        existing = cw.get(rr, cc)
        if existing == ch:
            crossings += 1

        # compactness: count adjacent letters around each cell
        for ar, ac in ((rr - 1, cc), (rr + 1, cc), (rr, cc - 1), (rr, cc + 1)):
            if cw.in_bounds(ar, ac) and cell_is_letter(cw.get(ar, ac)):
                touching += 1
    # Heavier weight on crossings
    return crossings * 10 + touching
