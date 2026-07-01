import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";

type ProjectCardProps = {
  image: string;
  category: string;
  title: string;
  year: string;
  featured?: boolean;
};

export default function ProjectCard({
  image,
  category,
  title,
  year,
  featured = false,
}: ProjectCardProps) {
  return (
    <article className="group cursor-pointer transition-all duration-500 hover:-translate-y-3">
      {/* Image */}
      <div className="relative overflow-hidden rounded-[28px] bg-neutral-100">
        <img
          src={image}
          alt={title}
          className={clsx(
            "w-full object-cover transition-transform duration-700 group-hover:scale-110",
            featured ? "h-[560px]" : "h-[340px]"
          )}
        />

        {/* Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-500 group-hover:bg-black/25">
          <span className="translate-y-4 rounded-full border border-white px-6 py-3 text-sm uppercase tracking-[0.25em] text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            View Project ↗
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="mt-5 flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-neutral-400">
            {category}
          </p>

          <h3 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold transition-transform duration-300 group-hover:-translate-y-1">
            {title}
          </h3>
        </div>

        <div className="flex flex-col items-end">
          <span className="text-sm text-neutral-400">{year}</span>

          <ArrowUpRight className="mt-3 transition-all duration-300 group-hover:translate-x-2 group-hover:-translate-y-2" />
        </div>
      </div>
    </article>
  );
}