from typing import Dict, List, Tuple

from src.entities.crossword import Crossword
from src.entities.placement import Placement


def extract_clues(
    cw: Crossword,
) -> Tuple[List[Tuple[int, Placement]], List[Tuple[int, Placement]]]:
    """Assign numbers to starts of across/down placements and return lists:
       [(number, placement), ...] for ACROSS and DOWN.
    Note: This uses the stored placements, not re-discovering all words in grid.
    """
    # Determine start-cells and numbering in reading order
    starts: Dict[Tuple[int, int], int] = {}
    num = 1

    # Identify all unique start cells (from placements) and number them in (r,c) order
    for p in sorted(cw.placements, key=lambda p: (p.r, p.c, p.direction)):
        starts.setdefault((p.r, p.c), 0)

    for r, c in sorted(starts.keys()):
        starts[(r, c)] = num
        num += 1

    across = []
    down = []
    for p in cw.placements:
        n = starts[(p.r, p.c)]
        if p.direction == "ACROSS":
            across.append((n, p))
        else:
            down.append((n, p))

    across.sort(key=lambda x: x[0])
    down.sort(key=lambda x: x[0])
    return across, down
