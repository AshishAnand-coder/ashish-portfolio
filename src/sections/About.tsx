import { motion } from "framer-motion";
import Container from "../components/ui/Container";
import { about } from "../constants/about";
import profile from "../assets/images/profile.png";

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-neutral-200 bg-[#F7F6F3] py-36"
    >
      <Container>
        <div className="grid gap-20 lg:grid-cols-2 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm uppercase tracking-[0.25em] text-neutral-500">
              05
            </p>

            <h2 className="mt-5 font-['Space_Grotesk'] text-6xl font-bold leading-tight">
              {about.title}
            </h2>

            <div className="mt-10 space-y-6 text-lg leading-8 text-neutral-600">
              <p>{about.paragraph1}</p>
              <p>{about.paragraph2}</p>
              <p>{about.paragraph3}</p>
            </div>

            <p className="mt-12 text-xl font-semibold">
              Ashish Anand
            </p>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="overflow-hidden rounded-[32px] bg-neutral-100">
              <img
                src={profile}
                alt="Ashish Anand"
                className="h-[650px] object-cover"
              />
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}