import Container from "../components/ui/Container";
import CapabilityCard from "../components/cards/CapabilityCard";
import { capabilities } from "../constants/capabilities";

export default function Capabilities() {
  return (
    <section
      id="services"
      className="border-t border-neutral-200 bg-[#F7F6F3] py-32"
    >
      <Container>

        <div className="mb-24 grid gap-10 lg:grid-cols-2">

            <div>

                <p className="text-sm uppercase tracking-[0.25em] text-neutral-500">
                03
                </p>

                <h2 className="mt-5 font-['Space_Grotesk'] text-7xl font-bold leading-none">
                    Capabilities
                </h2>

            </div>

            <p className="max-w-lg text-lg leading-8 text-neutral-600">
            I help brands and creators communicate through motion,
            editing and visual design that feels modern,
            memorable and purposeful.
            </p>

        </div>

        <div>
          {capabilities.map((item) => (
            <CapabilityCard
              key={item.id}
              {...item}
            />
          ))}
        </div>

      </Container>
    </section>
  );
}