import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import profile from "../../assets/images/profile.png";

export default function HeroImage() {
  const mouseX = useMotionValue(0);
const mouseY = useMotionValue(0);

const smoothX = useSpring(mouseX, {
  stiffness: 100,
  damping: 20,
});

const smoothY = useSpring(mouseY, {
  stiffness: 100,
  damping: 20,
});

const portraitX = useTransform(smoothX, [-300, 300], [-10, 10]);
const portraitY = useTransform(smoothY, [-300, 300], [-10, 10]);

const cardX = useTransform(smoothX, [-300, 300], [-20, 20]);
const cardY = useTransform(smoothY, [-300, 300], [-20, 20]);

const circleX = useTransform(smoothX, [-300, 300], [-5, 5]);
const circleY = useTransform(smoothY, [-300, 300], [-5, 5]);
  return (
    <motion.div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();

        mouseX.set(
          e.clientX - rect.left - rect.width / 2
        );

        mouseY.set(
          e.clientY - rect.top - rect.height / 2
        );
      }}
    
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="relative hidden lg:flex items-center justify-center"
    >
      {/* Large Circle */}
      <motion.div
        style={{
          x: circleX,
          y: circleY,
        }}
        className="absolute h-[620px] w-[620px] rounded-full border border-neutral-200"
      />

      {/* Small Decorative Dot */}
      <div className="absolute top-10 right-10 h-4 w-4 rounded-full bg-black" />

      {/* Small Decorative Dot */}
      <div className="absolute bottom-24 left-8 h-3 w-3 rounded-full bg-neutral-400" />

      {/* Portrait */}
      <motion.img
        style={{
          x: portraitX,
          y: portraitY,
        }}
        whileHover={{ y: -8, rotate: -1 }}
        transition={{ duration: 0.35 }}
        src={profile}
        alt="Ashish Anand"
        className="relative z-10 h-[720px] object-contain drop-shadow-[0_60px_120px_rgba(0,0,0,0.15)]"
      />

      {/* Floating Card */}
      <motion.div
        style={{
          x: cardX,
          y: cardY,
        }}
        animate={{ y: [-6, 6, -6] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-0 top-[58%] z-20 w-64 rounded-3xl border border-neutral-200 bg-white/90 p-6 backdrop-blur-md shadow-xl"
      >
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
          Creative Studio
        </p>

        <h3 className="mt-3 text-xl font-semibold">
          Motion Design
        </h3>

        <p className="mt-2 text-sm leading-6 text-neutral-600">
          Video Editing • Branding • Visual Storytelling
        </p>
      </motion.div>
    </motion.div>
  );
}