import { useEffect, useRef, useState } from "react";
import { Video, VideoOff, AlertTriangle } from "lucide-react";
import Button from "../ui/Button";
import {
  FilesetResolver,
  HandLandmarker,
} from "@mediapipe/tasks-vision";
/**
 * Webcam panel — Phase 3: real camera access via getUserMedia.
 * The <video> element plays the live MediaStream directly (no canvas
 * needed yet since no frame processing happens in this phase).
 */
function WebcamPanel({ onLandmarksDetected }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const handLandmarkerRef = useRef(null);
  const canvasRef = useRef(null);

  const [isCameraOn, setIsCameraOn] = useState(false);
  const [isRequesting, setIsRequesting] = useState(false);
  const [error, setError] = useState(null);

  async function startCamera() {
    setError(null);
    setIsRequesting(true);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsCameraOn(true);
      requestAnimationFrame(detectHands);
    } catch (err) {
      // Covers permission denial (NotAllowedError), no camera found
      // (NotFoundError), camera already in use (NotReadableError), etc.
      setError(
        err.name === "NotAllowedError"
          ? "Camera access was denied. Please allow camera permission in your browser settings and try again."
          : "Could not access the camera. Make sure it isn't in use by another app."
      );
      setIsCameraOn(false);
    } finally {
      setIsRequesting(false);
    }
  }

  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraOn(false);
    
  }
  async function loadHandLandmarker() {
  const vision = await FilesetResolver.forVisionTasks(
    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
  );

  handLandmarkerRef.current = await HandLandmarker.createFromOptions(
    vision,
    {
      baseOptions: {
        modelAssetPath:
          "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
      },
      runningMode: "VIDEO",
      numHands: 2,
    }
  );

  console.log("✅ MediaPipe Loaded");
}
function detectHands() {
  if (
    !handLandmarkerRef.current ||
    !videoRef.current ||
    !canvasRef.current ||
    videoRef.current.readyState < 2
  ) {
    requestAnimationFrame(detectHands);
    return;
  }

  const video = videoRef.current;
  const canvas = canvasRef.current;
  const ctx = canvas.getContext("2d");

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  const results = handLandmarkerRef.current.detectForVideo(
    video,
    performance.now()
  );

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (results.landmarks.length > 0) {
    const hand = results.landmarks[0];
    if (onLandmarksDetected) {
  onLandmarksDetected(hand);
}
    const indexOpen = hand[8].y < hand[6].y;
    console.log(
  "Tip:", hand[8].y.toFixed(3),
  "PIP:", hand[6].y.toFixed(3)
);
    console.log(
  indexOpen ? "☝️ Index Open" : "✊ Index Closed"
);
    for (const landmarks of results.landmarks) {
      for (const point of landmarks) {
        ctx.beginPath();
        ctx.arc(
          point.x * canvas.width,
          point.y * canvas.height,
          5,
          0,
          2 * Math.PI
        );
        ctx.fillStyle = "#00FF88";
        ctx.fill();
      }
    }
  }

  requestAnimationFrame(detectHands);
}
  // Release the camera if the user navigates away or the component
  // unmounts while the stream is still active.
  useEffect(() => {
    loadHandLandmarker();
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <div className="flex h-full flex-col rounded-2xl border border-base-border bg-base-surface p-5">
      {/* Status indicator */}
      <div className="mb-4 flex items-center justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
          Webcam Input
        </p>
        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${
              isCameraOn ? "bg-voice animate-pulse" : "bg-ink-muted"
            }`}
            aria-hidden="true"
          />
          <span className="text-xs text-ink-secondary">
            {isCameraOn ? "Camera On" : "Camera Off"}
          </span>
        </div>
      </div>

      {/* Video area */}
      <div className="relative flex flex-1 min-h-[320px] items-center justify-center overflow-hidden rounded-xl border border-dashed border-base-border bg-base">
        {/* The <video> element stays mounted so videoRef is always
            available to startCamera(); it's just visually hidden
            (opacity-0) until a stream is attached. */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`h-full w-full object-cover ${isCameraOn ? "opacity-100" : "absolute opacity-0"}`}
        />
        <canvas
  ref={canvasRef}
  className="absolute inset-0 h-full w-full"
/>

        {!isCameraOn && (
          <div className="flex flex-col items-center gap-3 px-6 text-center">
            {error ? (
              <>
                <AlertTriangle
                  className="h-10 w-10 text-red-400"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <p className="max-w-xs text-sm text-red-400">{error}</p>
              </>
            ) : (
              <>
                <VideoOff
                  className="h-10 w-10 text-ink-muted"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <p className="text-sm text-ink-secondary">
                  {isRequesting
                    ? "Requesting camera access…"
                    : "Start the camera to begin a translation session."}
                </p>
              </>
            )}
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="mt-5 flex gap-3">
        <Button
          variant="primary"
          className="flex-1"
          onClick={startCamera}
          disabled={isCameraOn || isRequesting}
        >
          Start Camera
        </Button>
        <Button
          variant="secondary"
          className="flex-1"
          onClick={stopCamera}
          disabled={!isCameraOn}
        >
          Stop Camera
        </Button>
      </div>
    </div>
  );
}

export default WebcamPanel;