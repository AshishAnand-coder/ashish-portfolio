import Container from "../components/ui/Container";
import { processSteps } from "../constants/process";
import { ArrowDown } from "lucide-react";

export default function CreativeProcess() {
  return (
    <section
      id="process"
      className="border-t border-neutral-200 bg-[#F7F6F3] py-36"
    >
      <Container>
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left Side */}
          <div className="lg:sticky lg:top-32 self-start">
            <p className="text-sm uppercase tracking-[0.25em] text-neutral-500">
              04
            </p>

            <h2 className="mt-5 font-['Space_Grotesk'] text-7xl font-bold leading-none">
              Creative
              <br />
              Process
            </h2>

            <p className="mt-8 max-w-md text-lg leading-8 text-neutral-600">
              Every successful project follows a clear process. I combine
              strategy, design and motion to create visuals that communicate
              with purpose.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative mt-10 lg:mt-0 border-l border-neutral-300 pl-10 md:pl-14 lg:pl-16">
            {processSteps.map((step, index) => (
              <div
                key={step.id}
                className="relative pb-24 last:pb-0"
              >
                {/* Circle */}
                <div className="absolute -left-[74px] flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-[#F7F6F3] text-sm font-semibold">
                  {step.id}
                </div>

                <h3 className="font-['Space_Grotesk'] text-4xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-5 max-w-xl text-lg leading-8 text-neutral-600">
                  {step.description}
                </p>

                {index !== processSteps.length - 1 && (
                  <ArrowDown
                    size={18}
                    className="mt-10 text-neutral-400"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}