import { motion } from "framer-motion";

type Props = {
  id: string;
  title: string;
  description: string;
  isLast?: boolean;
};

export default function ProcessCard({
  id,
  title,
  description,
  isLast = false,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
      className="relative pl-20"
    >
      {/* Timeline */}
      {!isLast && (
        <div className="absolute left-6 top-14 h-full w-px bg-neutral-300" />
      )}

      {/* Number Circle */}
      <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-neutral-300 bg-white font-semibold">
        {id}
      </div>

      <div className="pb-20">
        <h3 className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold">
          {title}
        </h3>

        <p className="mt-5 max-w-xl text-lg leading-8 text-neutral-600">
          {description}
        </p>
      </div>
    </motion.div>
  );
}