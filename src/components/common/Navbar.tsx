import { useEffect, useState } from "react";
import clsx from "clsx";
import Button from "../ui/Button";
import useActiveSection from "../../hooks/useActiveSection";

const navLinks = [
  { id: "work", label: "Projects", href: "#work" },
  { id: "services", label: "Services", href: "#services" },
  { id: "process", label: "Process", href: "#process" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed left-0 top-0 z-50 w-full transition-all duration-500",
        scrolled ? "py-4" : "py-7"
      )}
    >
      <div
        className={clsx(
          "mx-auto flex max-w-[1440px] items-center justify-between rounded-full px-8 transition-all duration-500",
          scrolled
            ? "w-[92%] border border-neutral-200 bg-white/80 shadow-lg backdrop-blur-xl"
            : "w-full bg-transparent"
        )}
      >
        <a
          href="#"
          className="font-['Space_Grotesk'] text-2xl font-black tracking-tight"
        >
          AA.
        </a>

        <nav className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={clsx(
                "relative py-2 text-sm font-medium transition-colors duration-300",
                activeSection === link.id
                  ? "text-black"
                  : "text-neutral-500 hover:text-black"
              )}
            >
              {link.label}

              <span
                className={clsx(
                  "absolute left-0 -bottom-1 h-[2px] rounded-full bg-black transition-all duration-300",
                  activeSection === link.id ? "w-full" : "w-0"
                )}
              />
            </a>
          ))}
        </nav>

        <Button>
          Let's Create →
        </Button>
      </div>
    </header>
  );
}