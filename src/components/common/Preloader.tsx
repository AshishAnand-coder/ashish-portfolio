import { AnimatePresence, motion } from "framer-motion";

type Props = {
  loading: boolean;
};

export default function Preloader({ loading }: Props) {
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[9999] overflow-hidden bg-[#0D0D0D] text-white"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            borderBottomLeftRadius: 48,
            borderBottomRightRadius: 48,
          }}
          transition={{
            duration: 1.15,
            ease: [0.76, 0, 0.24, 1],
          }}
        >
          <div className="flex h-full flex-col justify-between px-16 py-14">
            {/* Logo */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
              }}
              className="font-['Space_Grotesk'] text-5xl font-black"
            >
              AA.
            </motion.h1>

            {/* Main */}
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.2,
                  duration: 0.8,
                }}
                className="font-['Space_Grotesk'] text-[8vw] font-black leading-[0.9]"
              >
                DESIGNING
                <br />
                MOTION
                <br />
                THAT
                <br />
                MOVES.
              </motion.h2>
            </div>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: 0.8,
              }}
              className="flex items-center justify-between text-sm uppercase tracking-[0.3em] text-neutral-400"
            >
              <span>Ashish Anand</span>

              <span>2026</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}