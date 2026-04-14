import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { MainLayout } from "../components/main-layout";
import { AnimatedPage } from "../components/animated-page";
import { motion } from "framer-motion";
import { TeamSection } from "./team";

export default function Landing() {
  return (
    <AnimatedPage>
      <MainLayout>
        {/* Hero Section */}
        <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
          <div className="flex flex-col gap-6">
            <motion.header
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-3"
            >
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl leading-tight tracking-tight sm:text-5xl lg:text-7xl"
              >
                Welcome to Crossword Puzzle Generator
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="text-2xl text-muted-foreground"
              >
                Built by Group 9
              </motion.p>
            </motion.header>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              <Link to="/generate">
                <Button className="bg-black py-5 px-4 text-base text-white hover:bg-black/90">
                  Generate Crossword
                </Button>
              </Link>
            </motion.div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <img
              src="/images/crossword-puzzle-hero.png"
              alt="Crossword puzzle illustration"
              className="h-auto w-full max-w-xl object-contain"
            />
          </div>
        </section>
        
        {/* Team Section*/}
        <TeamSection />
      </MainLayout>
    </AnimatedPage>
  );
}
