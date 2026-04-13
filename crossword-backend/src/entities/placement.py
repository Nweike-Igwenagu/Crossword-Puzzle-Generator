from dataclasses import dataclass

@dataclass(frozen=True)
class Placement:
    word: str
    r: int
    c: int
    direction: str  # "ACROSS" or "DOWN"
