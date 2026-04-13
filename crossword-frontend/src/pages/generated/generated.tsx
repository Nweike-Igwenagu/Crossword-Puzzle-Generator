import { MainLayout } from "../../components/main-layout";

import { LetterGrid } from "./grid-letter";

export default function Generated() {
  const grid = [
    [" ", "C", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " "],
    [" ", "O", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " "],
    [" ", "N", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " "],
    [" ", "S", " ", "B", " ", " ", " ", " ", " ", " ", " ", "S", " ", " ", " "],
    [" ", "T", " ", "A", " ", " ", " ", "A", " ", "A", "G", "E", "N", "T", " "],
    [" ", "R", " ", "C", " ", " ", " ", "R", " ", " ", " ", "A", " ", " ", " "],
    [" ", "A", " ", "K", " ", " ", " ", "T", " ", "H", " ", "R", " ", " ", " "],
    [" ", "I", "N", "T", "E", "L", "L", "I", "G", "E", "N", "C", "E", " ", " "],
    [" ", "N", " ", "R", " ", " ", " ", "F", " ", "U", " ", "H", " ", "P", " "],
    [" ", "T", " ", "A", " ", " ", " ", "I", " ", "R", " ", " ", " ", "Y", " "],
    [" ", " ", " ", "C", " ", " ", " ", "C", " ", "I", " ", "G", " ", "T", " "],
    [" ", " ", " ", "K", " ", " ", " ", "I", " ", "S", " ", "R", " ", "H", " "],
    [" ", " ", " ", "I", " ", " ", " ", "A", "C", "T", "U", "A", "T", "O", "R"],
    [" ", " ", " ", "N", " ", " ", " ", "L", " ", "I", " ", "P", " ", "N", " "],
    [" ", " ", " ", "G", " ", " ", " ", " ", " ", "C", " ", "H", " ", " ", " "],
  ];

  return (
    <MainLayout>
      <h1 className="text-4xl font-semibold">Crossword puzzle generator</h1>

      <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
        <div className="mt-8 flex flex-col gap-8">
          <h2 className="text-xl font-semibold">AI Crossword Puzzle</h2>

          <LetterGrid grid={grid} />
        </div>

        <div className="flex justify-center lg:justify-end">
          <img
            src="/images/crossword-puzzle-hero4.webp"
            alt="Crossword puzzle illustration"
            className="h-auto w-full max-w-xl object-contain"
          />
        </div>
      </section>
    </MainLayout>
  );
}
