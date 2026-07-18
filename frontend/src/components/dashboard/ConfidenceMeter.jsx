/**
 * Visual confidence indicator for the current prediction. Fixed at 0%
 * for now since no model is connected yet — the bar and label will
 * become dynamic once real-time inference is wired up.
 */
function ConfidenceMeter({ confidence = 0 }) {
  return (
    <div className="rounded-2xl border border-base-border bg-base-surface p-5">
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
          Confidence
        </p>
        <span className="font-mono text-xs text-ink-secondary">{confidence}%</span>
      </div>

      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-base-elevated">
        <div
          className="h-full rounded-full bg-gradient-to-r from-signal to-voice transition-all duration-500"
          style={{ width: `${confidence}%` }}
        />
      </div>
    </div>
  );
}

export default ConfidenceMeter;