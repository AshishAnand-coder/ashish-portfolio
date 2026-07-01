import { motion } from "framer-motion";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import { hero } from "../constants/content";
import HeroImage from "../components/hero/HeroImage";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-52">

      <Container>
        <motion.section
          initial={{
            opacity: 0,
            y: 60,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1.3,
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        ></motion.section>

        <div className="grid items-center gap-24 lg:grid-cols-[0.95fr_1.05fr]">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: .8,
              ease: "easeOut",
            }}
          >

            {/* Badge */}

            <div className="mb-10 inline-flex items-center gap-3 rounded-full border border-neutral-300 bg-white px-5 py-2">

              <div className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" />

              <span className="text-sm uppercase tracking-[0.2em]">

                Available for Freelance

              </span>

            </div>

            {/* Heading */}

            <h1 className="
                font-['Space_Grotesk']
                font-black
                text-6xl
                md:text-7xl
                xl:text-[8rem]
                leading-[0.88]
                tracking-[-0.065em]
                ">

              {hero.title.map((item) => (

                <span
                  key={item}
                  className="block"
                >
                  {item}
                </span>

              ))}

            </h1>

            {/* Role */}

            <p className="mt-8 text-lg font-medium">

              {hero.role}

            </p>

            {/* Description */}

            <p className="
                mt-10
                max-w-[560px]
                text-xl
                leading-9
                text-neutral-600
                ">

              {hero.description}

            </p>

            {/* Buttons */}

            <div className="mt-12 flex flex-wrap gap-4">

              <Button>

                {hero.primary}

              </Button>

              <Button
                variant="secondary"
              >

                {hero.secondary}

              </Button>

            </div>

            {/* Categories */}

            <div className="mt-14 flex flex-wrap items-center gap-4 text-sm uppercase tracking-[0.2em] text-neutral-500">

              <span>Brand Films</span>
              <span>•</span>
              <span>Commercials</span>
              <span>•</span>
              <span>Social Content</span>
              <span>•</span>
              <span>Visual Identity</span>

            </div>

          </motion.div>

          {/* RIGHT */}

          <HeroImage />

        </div>

      </Container>

    </section>
  );
}