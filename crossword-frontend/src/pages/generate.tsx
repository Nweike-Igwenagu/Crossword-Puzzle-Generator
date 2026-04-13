import { Button } from "../components/ui/button";
import { Field, FieldLabel } from "../components/ui/field";
import { Textarea } from "../components/ui/textarea";
import { Input } from "../components/ui/input";
import { MainLayout } from "../components/main-layout";
import { useState } from "react";
import { Spinner } from "../components/ui/spinner";

export default function Generate() {
  const [title, setTitle] = useState("");
  const [words, setWords] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const wordArray = words
      .split(",")
      .map((word) => word.trim())
      .filter((word) => word.length > 0);

    try {
      setLoading(true);

      const params = new URLSearchParams();
      wordArray.forEach((word) => {
        params.append("words", word);
      });

      const response = await fetch(
        `http://localhost:8000/crossword?${params.toString()}`,
        {
          method: "GET",
        },
      );

      if (response.ok) {
        const data = await response.json();
        console.log(data);
        console.log("Crossword generated successfully");
      }
    } catch (error) {
      console.error("Error generating crossword:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <h1 className="text-4xl font-semibold">Crossword puzzle generator</h1>

      <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
        <form className="gap-4 flex flex-col" onSubmit={handleSubmit}>
          <Field>
            <FieldLabel htmlFor="title" className="text-lg">
              Title
            </FieldLabel>
            <Input
              id="title"
              placeholder="AI Crossword Puzzle"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="word-list" className="text-lg">
              Words
            </FieldLabel>
            <Textarea
              id="word-list"
              placeholder={`Type or paste your list of words here seprated by comma\n\nExample:\nartificial, intelligence, agent, search, actuator, graph, heuristic, constraint, backtracking, python,`}
              className="h-48 resize-none"
              value={words}
              onChange={(e) => setWords(e.target.value)}
            />
          </Field>

          <Field>
            <Button
              type="submit"
              disabled={loading || words.trim() === ""}
              className="bg-black text-white !w-fit disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Spinner /> Generating...
                </>
              ) : (
                "Generate"
              )}
            </Button>
          </Field>
        </form>

        <div className="flex justify-center lg:justify-end">
          <img
            src="/images/crossword-puzzle-hero2.png"
            alt="Crossword puzzle illustration"
            className="h-auto w-full max-w-xl object-contain"
          />
        </div>
      </section>
    </MainLayout>
  );
}
