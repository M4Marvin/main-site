import { useEffect, useRef, useState } from "react"

const CAPTURES = [
  {
    id: "overview",
    label: "Overview",
    src: "/charts-poster.webp",
    caption: "HYPEUSDT · per-trade footprint & volume",
    alt: "mFinancialCharts HYPEUSDT full footprint chart with per-trade bid/ask bricks and volume bars",
  },
  {
    id: "imbalance",
    label: "Imbalance",
    src: "/charts-footprint-zoom.webp",
    caption: "Zoomed bid/ask volume clusters",
    alt: "Zoomed footprint view of per-trade bid and ask volume clusters",
  },
  {
    id: "profile",
    label: "Profile",
    src: "/charts-near-profile.webp",
    caption: "NEARUSDT · wide footprint profile",
    alt: "NEARUSDT wide footprint chart with volume profile",
  },
] as const

type Mode = "recording" | "captures"
type CaptureId = (typeof CAPTURES)[number]["id"]

export function ChartsVisual() {
  const [mode, setMode] = useState<Mode>("recording")
  const [capture, setCapture] = useState<CaptureId>("overview")
  const videoRef = useRef<HTMLVideoElement>(null)
  const active = CAPTURES.find((item) => item.id === capture) ?? CAPTURES[0]

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    void video.play().catch(() => {})
  }, [mode])

  return (
    <div className="surface-card rounded-md p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-foreground uppercase">
          <span className="size-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
          {mode === "recording" ? "60 FPS RECORDING" : "FOOTPRINT CAPTURES"}
        </span>
        <div className="flex items-center gap-1 rounded-sm border border-border bg-background p-0.5">
          <button
            type="button"
            aria-pressed={mode === "recording"}
            onClick={() => setMode("recording")}
            className={`segment-btn rounded-sm px-2.5 py-1 font-mono text-[11px] tracking-[0.02em] ${
              mode === "recording" ? "bg-surface-elevated text-foreground" : "text-muted-foreground"
            }`}
          >
            Recording
          </button>
          <button
            type="button"
            aria-pressed={mode === "captures"}
            onClick={() => setMode("captures")}
            className={`segment-btn rounded-sm px-2.5 py-1 font-mono text-[11px] tracking-[0.02em] ${
              mode === "captures" ? "bg-surface-elevated text-foreground" : "text-muted-foreground"
            }`}
          >
            Captures
          </button>
        </div>
      </div>

      {mode === "recording" ? (
        <>
          <div className="mt-3 aspect-video w-full overflow-hidden rounded-sm border border-border bg-background">
            <video
              ref={videoRef}
              src="/charts-demo.mp4"
              poster="/charts-poster.webp"
              muted
              loop
              playsInline
              controls
              preload="metadata"
              className="h-full w-full object-cover"
              aria-label="Real Chromium recording of the mFinancialCharts footprint engine at 60 fps"
            />
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tabular-nums text-muted-foreground">
            <span>Real Chromium capture · HYPEUSDT &amp; NEARUSDT</span>
            <span>60 fps · Canvas</span>
          </div>
        </>
      ) : (
        <>
          <div className="mt-3 aspect-video w-full overflow-hidden rounded-sm border border-border bg-background">
            <img
              src={active.src}
              alt={active.alt}
              width={1600}
              height={900}
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] tabular-nums text-muted-foreground">
              {active.caption}
            </span>
            <div className="flex items-center gap-1 rounded-sm border border-border bg-background p-0.5">
              {CAPTURES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={capture === item.id}
                  onClick={() => setCapture(item.id)}
                  className={`segment-btn rounded-sm px-2 py-1 font-mono text-[10px] tracking-[0.02em] ${
                    capture === item.id
                      ? "bg-surface-elevated text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
