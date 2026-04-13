from typing import List

from src.entities.crossword import Crossword
from src.entities.placement import Placement
from src.utilities.can_place_word import can_place_word
from src.utilities.generate_candidate import generate_candidates
from src.utilities.place_word import place_word
from src.utilities.score_candidate import score_candidate
from src.utilities.undo_place import undo_place


def dfs_build(
    cw: Crossword,
    words: List[str],
    idx: int,
    best: dict,
    max_nodes: int,
    state: dict,
) -> None:
    """Depth-first search with backtracking.
    Tracks best solution by number of placed words.
    """
    # Node budget (keeps worst cases from blowing up)
    state["nodes"] += 1
    if state["nodes"] > max_nodes:
        return

    placed = len(cw.placements)
    if placed > best["placed"]:
        best["placed"] = placed
        best["cw"] = cw.copy()

    if idx >= len(words):
        return

    word = words[idx]

    # Generate and rank candidates
    candidates = generate_candidates(cw, word)
    # Filter feasible and sort by score desc
    feasible: List[Placement] = []
    for p in candidates:
        if can_place_word(cw, p.word, p.r, p.c, p.direction):
            feasible.append(p)
    feasible.sort(key=lambda p: score_candidate(cw, p), reverse=True)

    # DFS: try placements
    for p in feasible:
        changes = place_word(cw, p)
        dfs_build(cw, words, idx + 1, best, max_nodes, state)
        undo_place(cw, changes)

    # Optionally: skip word (lets us still build partial crossword if impossible)
    dfs_build(cw, words, idx + 1, best, max_nodes, state)
