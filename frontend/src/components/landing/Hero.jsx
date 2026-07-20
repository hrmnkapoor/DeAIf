import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";
import Waveform from "./Waveform";
import { scrollToSection } from "../../utils/scrollToSection";
import { useNavigate } from "react-router-dom";

// Shared, subtle fade-up used across the hero's staggered elements.
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: "easeOut" },
  }),
};

function Hero() {
  const navigate = useNavigate();
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24"
    >
      {/* Faint radial glow behind the content — quiet atmosphere, not a spotlight */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 35%, rgba(91,127,255,0.10) 0%, rgba(8,9,12,0) 70%)",
        }}
        aria-hidden="true"
      />

      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0}
        className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-voice"
      >
        AI-Powered Indian Sign Language Interpretation
      </motion.p>

      <motion.h1
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.1}
        className="max-w-4xl text-balance text-center font-display text-4xl font-semibold leading-[1.12] tracking-tight text-ink-primary sm:text-5xl md:text-6xl"
      >
        Breaking the Silence Through Artificial Intelligence
      </motion.h1>

      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.22}
        className="mt-6 max-w-2xl text-balance text-center text-base text-ink-secondary sm:text-lg"
      >
        DeAIf watches Indian Sign Language through an ordinary webcam and turns
        it into readable text and spoken words — in real time, with no human
        interpreter required.
      </motion.p>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.34}
        className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
      >
        <Button variant="primary" onClick={() => navigate("/translate")}>
  Start Translating
  <ArrowRight className="h-4 w-4" />
</Button>
        <Button variant="secondary" onClick={() => scrollToSection("how-it-works")}>
          Learn More
        </Button>
      </motion.div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.46}
        className="mt-20"
      >
        <Waveform />
      </motion.div>
    </section>
  );
}

export default Hero;
