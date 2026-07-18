import { Hand } from "lucide-react";

/**
 * Displays the single most recent recognized sign. Phase 2 has no
 * model behind it yet, so this always shows the empty/waiting state.
 */
function LivePredictionCard() {
  return (
    <div className="rounded-2xl border border-base-border bg-base-surface p-5">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
        Live Prediction
      </p>

      <div className="mt-4 flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-signal/10 text-signal">
          <Hand className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
        </div>
        <div>
          <p className="font-display text-2xl font-semibold text-ink-primary">—</p>
          <p className="text-sm text-ink-secondary">Waiting for a sign</p>
        </div>
      </div>
    </div>
  );
}

export default LivePredictionCard;