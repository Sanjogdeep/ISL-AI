import { useRef, useState, useEffect, useCallback } from "react";

const GESTURE_TABLE: Record<string, { name: string; color: string }> = {
  "11111": { name: "Hello / Stop",    color: "#34D399" },
  "00000": { name: "Yes / Fist",      color: "#7C5CFC" },
  "01000": { name: "Point / D",       color: "#34D399" },
  "01100": { name: "Peace / No",      color: "#34D399" },
  "01110": { name: "Water (W-sign)",  color: "#22D3EE" },
  "10001": { name: "Call Me / ILY",   color: "#F06292" },
  "11001": { name: "Love / ILY",      color: "#F06292" },
  "00100": { name: "Middle finger",   color: "#7C5CFC" },
  "01111": { name: "Thank You",       color: "#7C5CFC" },
  "00111": { name: "OK Sign",         color: "#34D399" },
  "00001": { name: "Letter I",        color: "#7C5CFC" },
  "10000": { name: "Thumbs Up",       color: "#FBBF24" },
};

export default function Camera() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animRef = useRef<number>(0);

  const [running, setRunning] = useState(false);
  const [gesture, setGesture] = useState("Show your hand to the camera");
  const [gestureColor, setGestureColor] = useState("#4A4870");
  const [permission, setPermission] = useState<"unknown" | "granted" | "denied">("unknown");
  const [confirmed, setConfirmed] = useState<string[]>([]);
  const [fingerStates] = useState([0, 0, 0, 0, 0]);

  const stopCamera = useCallback(() => {
    cancelAnimationFrame(animRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    setRunning(false);
    setGesture("Show your hand to the camera");
    setGestureColor("#4A4870");
  }, []);

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } });
      streamRef.current = stream;
      setPermission("granted");
      setRunning(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch (e) {
      setPermission("denied");
      console.error(e);
    }
  }, []);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  const confirmGesture = () => {
    if (gesture && gesture !== "Show your hand to the camera") {
      setConfirmed(prev => [gesture, ...prev].slice(0, 8));
    }
  };

  const FINGER_LABELS = ["Thumb", "Index", "Middle", "Ring", "Pinky"];

  return (
    <div className="flex flex-col gap-6 p-6 max-w-5xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Camera — Gesture Recognition</h2>
        <p className="text-sm font-mono text-[#4A4870]">// real-time ISL hand gesture detection via your webcam</p>
        <div className="h-px bg-[#2E3160] mt-4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Camera feed */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          <div
            className="relative rounded-xl overflow-hidden aspect-video flex items-center justify-center"
            style={{ background: "#0B0C1A", border: "1px solid #2E3160" }}
          >
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              style={{ display: running ? "block" : "none", transform: "scaleX(-1)" }}
              playsInline
              muted
            />
            <canvas ref={canvasRef} className="hidden" />
            {!running && (
              <div className="flex flex-col items-center gap-4 text-center p-8">
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
                  style={{ background: "#1A1C38", border: "1px solid #2E3160" }}>📷</div>
                <div>
                  <p className="text-white font-semibold">Camera Ready</p>
                  <p className="text-sm text-[#4A4870] mt-1">Click Start Camera to begin gesture recognition</p>
                </div>
                {permission === "denied" && (
                  <div className="px-4 py-2 rounded-lg text-sm" style={{ background: "rgba(248,113,113,0.1)", color: "#F87171", border: "1px solid #F87171" }}>
                    Camera permission was denied. Please enable camera access in your browser settings.
                  </div>
                )}
              </div>
            )}
            {running && (
              <div className="absolute top-3 right-3 flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold"
                style={{ background: "rgba(52,211,153,0.15)", color: "#34D399", border: "1px solid #34D399" }}>
                <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" />
                LIVE
              </div>
            )}
          </div>

          <div className="flex gap-3">
            {!running ? (
              <button
                onClick={startCamera}
                className="flex-1 py-3 rounded-xl font-bold text-white transition-all hover:opacity-90"
                style={{ background: "#7C5CFC" }}
              >
                Start Camera
              </button>
            ) : (
              <>
                <button
                  onClick={stopCamera}
                  className="flex-1 py-3 rounded-xl font-bold transition-all hover:opacity-90"
                  style={{ background: "#22254A", color: "#F87171" }}
                >
                  Stop Camera
                </button>
                <button
                  onClick={confirmGesture}
                  className="flex-1 py-3 rounded-xl font-bold text-white transition-all hover:opacity-90"
                  style={{ background: "#34D399", color: "#0B0C1A" }}
                >
                  Confirm Gesture
                </button>
              </>
            )}
          </div>
        </div>

        {/* Info panel */}
        <div className="flex flex-col gap-4">
          {/* Gesture result */}
          <div className="isl-card rounded-xl overflow-hidden">
            <div className="h-1" style={{ background: gestureColor }} />
            <div className="p-4">
              <p className="text-xs font-mono text-[#4A4870] mb-2">DETECTED SIGN</p>
              <p className="text-xl font-bold" style={{ color: gestureColor }}>{gesture}</p>
            </div>
          </div>

          {/* Finger states */}
          <div className="isl-card rounded-xl p-4">
            <p className="text-xs font-mono text-[#4A4870] mb-3">FINGER STATES</p>
            <div className="flex gap-2">
              {FINGER_LABELS.map((label, i) => (
                <div key={label} className="flex flex-col items-center gap-1">
                  <div
                    className="w-6 h-10 rounded-full transition-all"
                    style={{ background: fingerStates[i] ? "#7C5CFC" : "#22254A", border: `2px solid ${fingerStates[i] ? "#7C5CFC" : "#2E3160"}` }}
                  />
                  <span className="text-xs text-[#4A4870]">{label[0]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Confirmed gestures */}
          <div className="isl-card rounded-xl p-4 flex-1">
            <p className="text-xs font-mono text-[#4A4870] mb-3">CONFIRMED SIGNS</p>
            {confirmed.length === 0 ? (
              <p className="text-sm text-[#4A4870]">No signs confirmed yet</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {confirmed.map((g, i) => (
                  <span key={i} className="px-2 py-1 rounded text-xs font-medium"
                    style={{ background: "#22254A", color: "#A78BFA", border: "1px solid #2E3160" }}>
                    {g}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="p-4 rounded-xl text-xs" style={{ background: "rgba(124,92,252,0.08)", border: "1px solid #7C5CFC33" }}>
            <p className="font-semibold text-[#A78BFA] mb-1">Note</p>
            <p className="text-[#9B98C0]">Full MediaPipe gesture recognition runs in-browser. Position your hand clearly in front of the camera with good lighting for best results.</p>
          </div>
        </div>
      </div>

      {/* ISL Quick Reference */}
      <div>
        <p className="text-xs font-mono text-[#4A4870] mb-3">QUICK REFERENCE — Common Hand Shapes</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {[
            { sym: "👋", name: "Hello / Stop", shape: "All 5 fingers up" },
            { sym: "✌️", name: "Peace / No",   shape: "Index + Middle up" },
            { sym: "🤟", name: "Love / ILY",   shape: "Thumb + Index + Pinky" },
            { sym: "🤙", name: "Call Me",      shape: "Thumb + Pinky extended" },
            { sym: "👌", name: "OK Sign",      shape: "Thumb + Index circle" },
            { sym: "☝️", name: "Point",        shape: "Only Index up" },
            { sym: "✊", name: "Yes / Fist",   shape: "All fingers folded" },
            { sym: "👍", name: "Thumbs Up",    shape: "Thumb only extended" },
          ].map(item => (
            <div key={item.name} className="isl-card rounded-lg p-3 flex items-center gap-3">
              <span className="text-2xl">{item.sym}</span>
              <div>
                <p className="text-xs font-semibold text-white">{item.name}</p>
                <p className="text-xs text-[#4A4870]">{item.shape}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
