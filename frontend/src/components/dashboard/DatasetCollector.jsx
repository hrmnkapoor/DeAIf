import { useState } from "react";
import Button from "../ui/Button";

// A-Z gesture options for the dropdown.
const GESTURE_OPTIONS = Array.from({ length: 26 }, (_, i) =>
  String.fromCharCode(65 + i)
);

/**
 * DatasetCollector — UI for selecting a gesture and capturing training
 * samples for it. Phase-appropriate scope only: no backend call, no
 * ML logic, and no actual saving/storage of captured samples yet.
 */
function DatasetCollector({ currentLandmarks }) {
  const [selectedGesture, setSelectedGesture] = useState(GESTURE_OPTIONS[0]);
  const [samples, setSamples] = useState([]);

  function handleCaptureSample() {
  if (!currentLandmarks) {
    alert("No hand detected!");
    return;
  }

  const sample = {
    gesture: selectedGesture,
    landmarks: currentLandmarks,
    timestamp: Date.now(),
  };

  setSamples((prev) => [...prev, sample]);

  console.log("Sample Captured:", sample);
}
function handleDownloadDataset() {
  if (samples.length === 0) {
    alert("No samples to download!");
    return;
  }

  const blob = new Blob(
    [JSON.stringify(samples, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "dataset.json";

  link.click();

  URL.revokeObjectURL(url);
}
  return (
    <div className="rounded-2xl border border-base-border bg-base-surface p-5">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
        Dataset Collector
      </p>

      {/* Gesture selector */}
      <div className="mt-4">
        <label
          htmlFor="gesture-select"
          className="mb-2 block text-sm text-ink-secondary"
        >
          Select Gesture
        </label>
        <select
          id="gesture-select"
          value={selectedGesture}
          onChange={(e) => setSelectedGesture(e.target.value)}
          className="w-full rounded-xl border border-base-border bg-base px-3 py-2.5
            text-sm text-ink-primary transition-colors duration-200
            focus:border-signal focus:outline-none"
        >
          {GESTURE_OPTIONS.map((letter) => (
            <option key={letter} value={letter} className="bg-base-surface text-ink-primary">
              {letter}
            </option>
          ))}
        </select>
      </div>

      {/* Collected samples count */}
      <div className="mt-5 rounded-xl border border-base-border bg-base p-4">
        <p className="text-sm text-ink-secondary">Collected Samples</p>
        <p className="mt-1 font-display text-2xl font-semibold text-ink-primary">
  {samples.length}
</p>
      </div>

      {/* Capture action */}
      <div className="mt-5 flex gap-3">
  <Button
    variant="primary"
    className="flex-1"
    onClick={handleCaptureSample}
  >
    Capture Sample
  </Button>

  <Button
    variant="secondary"
    className="flex-1"
    onClick={handleDownloadDataset}
  >
    Download JSON
  </Button>
</div>
    </div>
  );
}

export default DatasetCollector;