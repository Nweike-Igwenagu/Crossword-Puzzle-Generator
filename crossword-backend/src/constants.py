DIRS = {
    "ACROSS": (0, 1),
    "DOWN": (1, 0),
}

OPPOSITE = {
    "ACROSS": "DOWN",
    "DOWN": "ACROSS",
}

BLOCK = " "
EMPTY = "."


def cell_is_letter(ch: str) -> bool:
    return ch not in (EMPTY, BLOCK)
