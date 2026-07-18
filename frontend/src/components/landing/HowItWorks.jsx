import { motion } from "framer-motion";
import { Camera, BrainCircuit, Captions, Volume2, ArrowRight } from "lucide-react";

// This genuinely is a sequence — each step feeds the next — so
// numbering and a connecting line encode real information here,
// unlike a generic "01 / 02 / 03" used purely for decoration.
const STEPS = [
  {
    number: "01",
    icon: Camera,
    title: "Webcam",
    description: "Point any standard camera at the person signing. No extra equipment.",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "AI",
    description: "Hand and body landmarks are extracted and classified as they move.",
  },
  {
    number: "03",
    icon: Captions,
    title: "Text",
    description: "Recognized signs appear instantly as a live, readable transcript.",
  },
  {
    number: "04",
    icon: Volume2,
    title: "Voice",
    description: "The transcript is read aloud, completing the conversation.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-base-border bg-base-surface/40 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-voice">
            How It Works
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl">
            From a gesture to a spoken word, in under a second
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="relative flex flex-col items-center text-center"
            >
              {/* Connecting arrow between steps (hidden on mobile, and after the last step) */}
              {index < STEPS.length - 1 && (
                <ArrowRight
                  className="absolute -right-6 top-7 hidden h-4 w-4 text-ink-muted lg:block"
                  aria-hidden="true"
                />
              )}

              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-base-border bg-base text-signal">
                <step.icon className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
              </div>

              <span className="mt-4 font-mono text-xs text-ink-muted">{step.number}</span>
              <h3 className="mt-1 font-display text-lg font-semibold text-ink-primary">
                {step.title}
              </h3>
              <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-ink-secondary">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
