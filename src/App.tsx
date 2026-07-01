import Navbar from "./components/common/Navbar";
import Hero from "./sections/Hero";
import SelectedWork from "./sections/SelectedWork";
import Capabilities from "./sections/Capabilities";
import CreativeProcess from "./sections/CreativeProcess";
import About from "./sections/About";
import Contact from "./sections/Contact";
import useLenis from "./hooks/useLenis";
import { useEffect, useState } from "react";
import Preloader from "./components/common/Preloader";
import { motion } from "framer-motion";

export default function App() {
  const hasVisited = sessionStorage.getItem("portfolio-loaded");

  const [loading, setLoading] = useState(!hasVisited);

  useEffect(() => {
    if (hasVisited) return;

    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      sessionStorage.setItem("portfolio-loaded", "true");
      setLoading(false);
      document.body.style.overflow = "auto";
    }, 1800);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "auto";
    };
  }, []);
  useLenis();
  return (
    <>
      {loading && <Preloader loading={loading} />}

      <motion.main
          initial={{ opacity: 0 }}
          animate={{
              opacity: loading ? 0 : 1,
          }}
          transition={{
              duration: 0.8,
              delay: 0.2,
          }}
      ></motion.main>

      <Navbar />
      <Hero />
      <SelectedWork />
      <Capabilities />
      <CreativeProcess />
      <About />
      <Contact />
    </>
  );
}