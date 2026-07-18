import { motion } from "framer-motion";
import { Repeat, Languages, BookOpen } from "lucide-react";

const VISION_POINTS = [
  {
    icon: Repeat,
    text: "Two-way conversation — typing or speaking back to a Deaf person through an animated sign avatar.",
  },
  {
    icon: BookOpen,
    text: "A growing vocabulary — expanding from core words and the alphabet toward everyday conversational signing.",
  },
  {
    icon: Languages,
    text: "Room for more sign languages — a system designed to extend beyond ISL as more data becomes available.",
  },
];

function FutureVision() {
  return (
    <section id="vision" className="px-6 py-28">
      <div className="mx-auto max-w-4xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal">
          Future Vision
        </p>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-4 text-balance font-display text-3xl font-semibold leading-tight tracking-tight text-ink-primary sm:text-4xl"
        >
          Today, DeAIf listens through a camera. Tomorrow, it speaks back.
        </motion.h2>

        <p className="mx-auto mt-6 max-w-2xl text-ink-secondary">
          Real-time recognition is the first step. The goal is a system that
          holds a full conversation — understanding sign language and
          responding in it too.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-5 text-left sm:grid-cols-3">
          {VISION_POINTS.map((point, index) => (
            <motion.div
              key={point.text}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="rounded-2xl border border-base-border bg-base-surface p-6"
            >
              <point.icon className="h-5 w-5 text-voice" strokeWidth={2} aria-hidden="true" />
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">{point.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FutureVision;
