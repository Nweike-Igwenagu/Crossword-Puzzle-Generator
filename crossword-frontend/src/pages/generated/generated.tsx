import { AnimatedPage } from "../../components/animated-page";
import { MainLayout } from "../../components/main-layout";
import { LetterGrid } from "./grid-letter";
import { useLocation } from "react-router-dom";

export default function Generated() {
  const location = useLocation();
  const data = location.state;

  return (
    <AnimatedPage>
      <MainLayout>
        <h1 className="text-4xl font-semibold">Crossword puzzle generator</h1>

        <section className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          <div className="flex flex-col gap-8">
            <div className="mt-8 flex flex-col gap-8">
              <h2 className="text-xl font-semibold">{data.title}</h2>

              <LetterGrid grid={data.grid} />
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-medium">Placed words</h3>

              <ol className="list-decimal list-inside grid grid-cols-2">
                {data.meta.requested_words.map((word: string) => (
                  <li>{word.charAt(0).toUpperCase() + word.slice(1)}</li>
                ))}
              </ol>
            </div>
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
    </AnimatedPage>
  );
}
