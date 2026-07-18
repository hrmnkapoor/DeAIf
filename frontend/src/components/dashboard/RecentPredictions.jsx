import { History } from "lucide-react";

/**
 * Shows a running log of recently recognized signs. Empty state only
 * for now — will populate once real-time recognition exists.
 */
function RecentPredictions() {
  return (
    <div className="rounded-2xl border border-base-border bg-base-surface p-5">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
        Recent Predictions
      </p>

      <div className="mt-4 flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-base-border py-10 text-center">
        <History className="h-6 w-6 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
        <p className="max-w-xs text-sm text-ink-secondary">
          Recognized signs will appear here as a running history once
          translation starts.
        </p>
      </div>
    </div>
  );
}

export default RecentPredictions;