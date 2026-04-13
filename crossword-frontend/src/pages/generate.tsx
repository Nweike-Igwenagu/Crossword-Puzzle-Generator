import { Button } from "../components/ui/button";
import { Field, FieldLabel } from "../components/ui/field";
import { Textarea } from "../components/ui/textarea";
import { Input } from "../components/ui/input";
import { MainLayout } from "../components/main-layout";
import { Link } from "react-router-dom";

export default function Generate() {
  return (
    <MainLayout>
      <h1 className="text-4xl font-semibold">Crossword puzzle generator</h1>

      <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
        <form className="gap-4 flex flex-col">
          <Field>
            <FieldLabel htmlFor="title" className="text-lg">
              Title
            </FieldLabel>
            <Input id="title" placeholder="AI Crossword Puzzle" />
          </Field>

          <Field>
            <FieldLabel htmlFor="word-list" className="text-lg">
              Words
            </FieldLabel>
            <Textarea
              id="word-list"
              placeholder={`Type or paste your list of words here\n\nExample:\nalgorithm, a set of steps a computer follows to solve a problem\nactuator, a device that moves or controls a part of a machine\ndataset, a collection of data used for analysis or training`}
              className="h-48 resize-none"
            />
          </Field>

          <Field>
            <Link to="/generated">
              <Button type="submit" className="bg-black text-white !w-fit">
                Generate
              </Button>
            </Link>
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
