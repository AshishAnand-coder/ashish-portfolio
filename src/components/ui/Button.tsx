import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";

type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  variant = "primary",
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:translate-y-0",
        variant === "primary"
          ? "bg-black text-white hover:-translate-y-1 hover:shadow-xl"
          : "border border-neutral-300 hover:bg-neutral-100"
      )}
    >
      {children}

      <ArrowUpRight size={18} />
    </button>
  );
}