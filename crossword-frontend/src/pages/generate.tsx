import { Button } from "../components/ui/button";
import { Field, FieldLabel } from "../components/ui/field";
import { Textarea } from "../components/ui/textarea";
import { Input } from "../components/ui/input";
import { MainLayout } from "../components/main-layout";
import { useState } from "react";
import { Spinner } from "../components/ui/spinner";
import { useNavigate } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import { AnimatedPage } from "../components/animated-page";

export default function Generate() {
  const exampleWords = [
    {
      label: "Space",
      words: [
        "nebula",
        "galaxy",
        "quasar",
        "pulsar",
        "comet",
        "asteroid",
        "orbit",
        "gravity",
        "supernova",
        "telescope",
        "cosmos",
        "blackhole",
      ],
    },
    {
      label: "Food",
      words: [
        "spaghetti",
        "croissant",
        "sushi",
        "tacos",
        "ramen",
        "paella",
        "bruschetta",
        "quesadilla",
        "dumpling",
        "lasagna",
        "curry",
      ],
    },
    {
      label: "Music",
      words: [
        "melody",
        "rhythm",
        "harmony",
        "tempo",
        "chord",
        "symphony",
        "crescendo",
        "arpeggio",
        "cadence",
        "vibrato",
        "improvisation",
      ],
    },
    {
      label: "Sports",
      words: [
        "marathon",
        "tournament",
        "championship",
        "dribble",
        "goalkeeper",
        "quarterback",
        "gymnastics",
        "triathlon",
        "volleyball",
        "badminton",
      ],
    },
    {
      label: "Nature",
      words: [
        "waterfall",
        "canyon",
        "glacier",
        "savanna",
        "tundra",
        "archipelago",
        "rainforest",
        "plateau",
        "mangrove",
        "estuary",
      ],
    },
    {
      label: "Medicine",
      words: [
        "diagnosis",
        "prognosis",
        "antibiotic",
        "pathogen",
        "neurology",
        "cardiology",
        "immunology",
        "pharmacy",
        "metabolism",
        "vaccination",
        "epidemiology",
      ],
    },
    {
      label: "Business",
      words: [
        "entrepreneur",
        "investment",
        "portfolio",
        "acquisition",
        "stakeholder",
        "liquidity",
        "valuation",
        "diversification",
        "leverage",
        "arbitrage",
      ],
    },
    {
      label: "Geography",
      words: [
        "equator",
        "longitude",
        "latitude",
        "peninsula",
        "hemisphere",
        "isthmus",
        "meridian",
        "topography",
        "cartography",
        "elevation",
      ],
    },
    {
      label: "Psychology",
      words: [
        "cognition",
        "perception",
        "motivation",
        "unconscious",
        "reinforcement",
        "attachment",
        "introspection",
        "conditioning",
        "empathy",
        "resilience",
      ],
    },
    {
      label: "Chemistry",
      words: [
        "molecule",
        "electron",
        "catalyst",
        "polymer",
        "oxidation",
        "reduction",
        "isotope",
        "equilibrium",
        "titration",
        "thermodynamics",
        "electrolysis",
      ],
    },
  ];

  const [title, setTitle] = useState("");
  const [words, setWords] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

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
        data.title = title;
        navigate("/generated", { state: data });
        console.log("Crossword generated successfully");
      }
    } catch (error) {
      console.error("Error generating crossword:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatedPage>
      <MainLayout>
        <h1 className="text-4xl font-semibold">Crossword puzzle generator</h1>

        <section className="grid items-center lg:grid-cols-2">
          <form className="gap-8 flex flex-col" onSubmit={handleSubmit}>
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

              <div className="flex w-full flex-wrap gap-2 mt-2">
                {exampleWords.map((word) => (
                  <Badge
                    className="cursor-pointer p-3 rounded-full"
                    key={word.label}
                    variant="outline"
                    onClick={() => {
                      setWords(word.words.join(", "));
                      setTitle(`${word.label} Crossword Puzzle`);
                    }}
                  >
                    {word.label}
                  </Badge>
                ))}
              </div>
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
                  "Generate Crossword"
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
    </AnimatedPage>
  );
}
