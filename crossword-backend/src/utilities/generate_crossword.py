import random
from typing import List, Optional

from src.entities.crossword import Crossword
from src.utilities import dfs_build


def generate_crossword(
    words: List[str],
    rows: int = 15,
    cols: int = 15,
    seed: Optional[int] = 0,
    max_nodes: int = 200_000,
) -> Crossword:
    """Generate a crossword using DFS/backtracking from a list of words."""
    if seed is not None:
        random.seed(seed)

    cleaned = []
    for w in words:
        w = w.strip().upper()
        if not w:
            continue
        if any(ch < "A" or ch > "Z" for ch in w):
            raise ValueError(f"Only A-Z words supported. Bad word: {w!r}")
        cleaned.append(w)

    # Harder words first helps DFS
    cleaned.sort(key=len, reverse=True)

    cw = Crossword(rows, cols)
    best = {"placed": 0, "cw": cw.copy()}
    state = {"nodes": 0}

    dfs_build(cw, cleaned, 0, best, max_nodes=max_nodes, state=state)
    return best["cw"]
