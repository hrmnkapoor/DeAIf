/**
 * Displays the running transcript being built from recognized signs.
 * Placeholder text only — no recognition logic exists yet.
 */
function LiveSentenceCard() {
  return (
    <div className="rounded-2xl border border-base-border bg-base-surface p-5">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
        Live Sentence
      </p>

      <div className="mt-4 min-h-[88px] rounded-xl border border-base-border bg-base p-4">
        <p className="text-sm leading-relaxed text-ink-secondary">
          Your translated sentence will build here as signs are recognized.
        </p>
      </div>
    </div>
  );
}

export default LiveSentenceCard;