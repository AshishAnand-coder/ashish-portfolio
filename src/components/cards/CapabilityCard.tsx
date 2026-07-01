import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

type Props = {
  id: string;
  title: string;
  description: string;
};

export default function CapabilityCard({
  id,
  title,
  description,
}: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5 }}
      className="group border-t border-neutral-200"
    >
      <div className="grid grid-cols-12 items-center py-12 transition duration-300 group-hover:bg-neutral-50">

        <div className="col-span-2">
          <span className="text-neutral-400 text-sm">
            {id}
          </span>
        </div>

        <div className="col-span-8">

          <h3 className="font-['Space_Grotesk'] text-4xl font-bold">

            {title}

          </h3>

          <p className="mt-4 max-w-xl text-neutral-600 leading-8">

            {description}

          </p>

        </div>

        <div className="flex justify-end">

          <ArrowUpRight
            className="transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            size={28}
          />

        </div>

      </div>
    </motion.article>
  );
}