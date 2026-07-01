import { ArrowRight } from "lucide-react";
import Container from "../components/ui/Container";
import ProjectCard from "../components/cards/ProjectCard";
import { projects } from "../constants/projects";

export default function SelectedWork() {
  return (
    <section
      id="work"
      className="border-t border-neutral-200 bg-[#F7F6F3] py-36"
    >
      <Container>
        {/* Header */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-neutral-400">
              02
            </p>

            <h2 className="mt-4 font-['Space_Grotesk'] text-6xl font-black tracking-[-0.05em]">
              Featured Projects
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
              Crafting motion-first experiences through cinematic editing,
              visual storytelling and modern design systems.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-neutral-400">
              <span>Motion Graphics</span>
              <span>•</span>
              <span>Commercials</span>
              <span>•</span>
              <span>Brand Films</span>
              <span>•</span>
              <span>Visual Identity</span>
            </div>
          </div>

          <button className="flex items-center gap-3 text-lg font-semibold transition hover:gap-5">
            Explore Projects
            <ArrowRight size={20} />
          </button>
        </div>

        <div className="mt-16 h-px bg-neutral-200" />

        {/* Featured */}
        <div className="mt-16">
          <ProjectCard {...projects[0]} />
        </div>

        {/* Secondary */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <ProjectCard {...projects[1]} />
          <ProjectCard {...projects[2]} />
        </div>
      </Container>
    </section>
  );
}