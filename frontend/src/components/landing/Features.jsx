import { motion } from "framer-motion";
import { Hand, BrainCircuit, Captions, Volume2 } from "lucide-react";

const FEATURES = [
  {
    icon: Hand,
    title: "Real-Time Sign Detection",
    description:
      "Hand and body movement is tracked directly from your webcam, frame by frame — no gloves, sensors, or special hardware required.",
  },
  {
    icon: BrainCircuit,
    title: "AI Interpretation",
    description:
      "A model trained on Indian Sign Language recognizes each gesture as it happens, understanding motion and shape rather than a single frozen pose.",
  },
  {
    icon: Captions,
    title: "Text Generation",
    description:
      "Recognized signs are converted into clear, readable text as they occur — building a live transcript of the conversation on screen.",
  },
  {
    icon: Volume2,
    title: "Speech Output",
    description:
      "The transcript can be read aloud in a natural voice, so the person on the other side of the conversation can simply listen.",
  },
];

function FeatureCard({ icon: Icon, title, description, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      className="group rounded-2xl border border-base-border bg-base-surface p-6 transition-colors duration-300 hover:border-signal/40 hover:bg-base-elevated"
    >
      <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-signal/10 text-signal transition-colors duration-300 group-hover:bg-signal/15">
        <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
      </div>
      <h3 className="font-display text-lg font-semibold text-ink-primary">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{description}</p>
    </motion.div>
  );
}

function Features() {
  return (
    <section id="features" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal">
            What DeAIf Does
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl">
            One pipeline, four jobs done in real time
          </h2>
          <p className="mt-4 text-ink-secondary">
            Each part of the system handles one step of the translation, so
            the whole pipeline stays fast, reliable, and easy to improve over
            time.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.title} index={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
