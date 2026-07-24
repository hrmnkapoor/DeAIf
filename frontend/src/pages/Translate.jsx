import DatasetCollector from "../components/dashboard/DatasetCollector";
import { Volume2, RotateCcw } from "lucide-react";
import DashboardHeader from "../components/layout/DashboardHeader";
import Button from "../components/ui/Button";
import WebcamPanel from "../components/dashboard/WebcamPanel";
import LivePredictionCard from "../components/dashboard/LivePredictionCard";
import LiveSentenceCard from "../components/dashboard/LiveSentenceCard";
import ConfidenceMeter from "../components/dashboard/ConfidenceMeter";
import RecentPredictions from "../components/dashboard/RecentPredictions";
import { useState } from "react";

/**
 * The DeAIf translation dashboard (Phase 2).
 * Purely presentational — no webcam access and no AI/model logic yet.
 * Layout: webcam panel on the left, live prediction/sentence/confidence
 * and actions on the right, recent predictions history along the bottom.
 */
function Translate() {
  const [currentLandmarks, setCurrentLandmarks] = useState(null);
  return (
    <div className="min-h-screen bg-base">
      <DashboardHeader />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal">
            Translation Session
          </p>
          <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink-primary sm:text-3xl">
            Translate Sign Language
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Left side: webcam */}
          <div className="lg:col-span-3">
            <WebcamPanel onLandmarksDetected={setCurrentLandmarks} />
          </div>

          {/* Right side: live results + actions */}
          <div className="flex flex-col gap-5 lg:col-span-2">
            <LivePredictionCard />
            <LiveSentenceCard />
            <ConfidenceMeter confidence={0} />

            <div className="flex gap-3">
              <Button variant="primary" className="flex-1">
                <Volume2 className="h-4 w-4" />
                Speak
              </Button>
              <Button variant="secondary" className="flex-1">
                <RotateCcw className="h-4 w-4" />
                Clear
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom */}
<div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
  <RecentPredictions />
  <DatasetCollector currentLandmarks={currentLandmarks} />
</div>
      </main>
    </div>
  );
}

export default Translate;