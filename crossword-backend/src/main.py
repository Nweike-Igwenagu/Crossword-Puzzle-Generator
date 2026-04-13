from typing import Any, Dict, List, Optional
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from src.utilities import extract_clues, finalize_with_blocks, generate_crossword

app = FastAPI(title="G9 Crossword")

origins = [
    "http://localhost:5173",   
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,      
    allow_credentials=True,
    allow_methods=["*"],         
    allow_headers=["*"],        
)


def _placement_to_dict(n: int, p) -> Dict[str, Any]:
    return {
        "number": n,
        "word": p.word,
        "row": p.r,
        "col": p.c,
        "direction": p.direction,  # "ACROSS" or "DOWN"
    }


@app.get("/crossword")
def get_crossword(
    words: List[str] = Query(
        default=[
            "artificial",
            "intelligence",
            "agent",
            "search",
            "actuator",
            "graph",
            "heuristic",
            "constraint",
            "backtracking",
            "python",
        ]
    ),
    rows: int = 15,
    cols: int = 15,
    seed: Optional[int] = 7,
    max_nodes: int = 250_000,
    with_blocks: bool = True,
) -> Dict[str, Any]:
    """
    Generates a crossword and returns JSON suitable for rendering:
      - grid: 2D array of characters (BLOCK is " ", EMPTY becomes " " if with_blocks=True)
      - grid_text: newline-joined string version
      - placements: across/down with clue numbers
      - meta: size, seed, counts
    """
    cw = generate_crossword(words, rows=rows, cols=cols, seed=seed, max_nodes=max_nodes)

    cw_for_grid = finalize_with_blocks(cw) if with_blocks else cw

    # Grid as 2D array of single-character strings
    grid = [row[:] for row in cw_for_grid.grid]

    # Clue/placement lists (note: extract_clues uses cw.placements, so pass cw not cw_for_grid)
    across, down = extract_clues(cw)

    across_out = [_placement_to_dict(n, p) for n, p in across]
    down_out = [_placement_to_dict(n, p) for n, p in down]

    return {
        "grid": grid,
        "grid_text": cw_for_grid.render(),
        "pretty_text": cw_for_grid.render_pretty(),
        "placements": {
            "across": across_out,
            "down": down_out,
        },
        "meta": {
            "rows": rows,
            "cols": cols,
            "seed": seed,
            "max_nodes": max_nodes,
            "with_blocks": with_blocks,
            "requested_words": [w.strip() for w in words if w and w.strip()],
            "placed_count": len(cw.placements),
        },
    }


@app.get("/")
def root():
    words = [
        "artificial",
        "intelligence",
        "agent",
        "search",
        "actuator",
        "graph",
        "heuristic",
        "constraint",
        "backtracking",
        "python",
    ]

    cw = generate_crossword(words, rows=15, cols=15, seed=7, max_nodes=250_000)
    cw_blocks = finalize_with_blocks(cw)

    print("=== GRID (with blocks) ===")
    print(cw_blocks.render())

    print("\n=== GRID (pretty) ===")
    print(cw_blocks.render_pretty())

    across, down = extract_clues(cw)
    print("\n=== PLACEMENTS (answer key) ===")
    for n, p in across:
        print(f"{n:>2} ACROSS @ ({p.r},{p.c}) : {p.word}")
    for n, p in down:
        print(f"{n:>2} DOWN   @ ({p.r},{p.c}) : {p.word}")

    print(f"\nPlaced {len(cw.placements)} / {len(set(w.upper() for w in words))} words")
    return {"message: Welcome to Crossword Puzzle Generator by Group 9"}
