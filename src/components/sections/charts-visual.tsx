import { useEffect, useRef, useState } from "react"
import { SegmentedControl } from "@/components/ui/segmented-control"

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

const MODE_OPTIONS = [
  { id: "recording", label: "Recording" },
  { id: "captures", label: "Captures" },
] as const

export function ChartsVisual() {
  const [mode, setMode] = useState<Mode>("recording")
  const [capture, setCapture] = useState<CaptureId>("overview")
  const videoRef = useRef<HTMLVideoElement>(null)
  const active = CAPTURES.find((item) => item.id === capture) ?? CAPTURES[0]

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false

    const sync = () => {
      if (motionQuery.matches || !visible) {
        video.pause()
        return
      }
      void video.play().catch(() => {})
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        sync()
      },
      { threshold: 0.25 },
    )
    observer.observe(video)
    motionQuery.addEventListener("change", sync)

    return () => {
      observer.disconnect()
      motionQuery.removeEventListener("change", sync)
      video.pause()
    }
  }, [mode])

  return (
    <div className="surface-card rounded-sm p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-foreground uppercase">
          <span className="size-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
          {mode === "recording" ? "60 FPS RECORDING" : "FOOTPRINT CAPTURES"}
        </span>
        <SegmentedControl
          label="Chart view"
          options={MODE_OPTIONS}
          value={mode}
          onChange={setMode}
        />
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
              preload="none"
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
            <SegmentedControl
              label="Chart capture"
              options={CAPTURES}
              value={capture}
              onChange={setCapture}
            />
          </div>
        </>
      )}
    </div>
  )
}
