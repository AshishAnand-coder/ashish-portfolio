import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Container from "../components/ui/Container";

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-neutral-200 bg-[#F7F6F3] py-40"
    >
      <Container>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <p className="text-sm uppercase tracking-[0.25em] text-neutral-500">
            05
          </p>

          <h2 className="mt-6 font-['Space_Grotesk'] text-6xl md:text-8xl font-bold leading-none">
            Let's Create
            <br />
            Something
            <br />
            Extraordinary.
          </h2>

          <p className="mt-12 max-w-xl text-lg leading-8 text-neutral-600">
            Available for freelance projects,
            motion graphics, video editing,
            brand films and creative collaborations.
          </p>

          <a
            href="mailto:ashish@example.com"
            className="group mt-16 inline-flex items-center gap-3 rounded-full bg-black px-8 py-4 text-white transition hover:scale-105"
          >
            Let's Talk

            <ArrowUpRight
              className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
              size={20}
            />
          </a>

        </motion.div>

      </Container>
    </section>
  );
}