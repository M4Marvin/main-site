import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * The Sirius demo video, as `m4marvin.com/work/sirius` shows it.
 *
 * The source is a 1280x720 (16:9) walkthrough, so it fits the page's 16:9
 * video frame without letterboxing or a layout jump. It starts on scroll with
 * a poster and a keyboard play/pause control.
 *
 * Muted is not a preference: Chrome, Firefox and Safari all refuse to start a
 * video with sound. The score still exists in the file for a real player.
 *
 * Two things keep a silent loop from being hostile: reduced motion means
 * nothing autoplays, and clicking/pressing Space on the focused video pauses
 * and resumes it. `controls` is not used so it still reads as an animated
 * image, not a player.
 */
export const SIRIUS_DEMO_VIDEO = "/sirius-demo.mp4"
export const SIRIUS_DEMO_POSTER = "/sirius-card.webp"

export function DemoVideo({ title, className }: { title: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Set on the element rather than trusting the attribute, so the browser sees a muted
    // video before it decides whether to allow the play() below.
    el.muted = true

    // Same rule the Reveal component follows: reduced motion means nothing moves on its own.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return

    let started = false
    const start = () => {
      if (started) return
      started = true
      // A refused autoplay is not an error worth surfacing: the poster still shows.
      void el.play().catch(() => {})
    }

    // Fire once the video is meaningfully on screen, and only the first time: after that the
    // reader owns it, so a pause is never undone behind their back.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start()
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    const el = ref.current
    if (!el) return
    if (el.paused) void el.play().catch(() => {})
    else el.pause()
  }

  return (
    <div className="group relative">
      <video
        ref={ref}
        src={SIRIUS_DEMO_VIDEO}
        poster={SIRIUS_DEMO_POSTER}
        title={title}
        aria-label={playing ? `${title} — pause` : `${title} — play`}
        aria-pressed={playing}
        muted
        loop
        playsInline
        preload="none"
        tabIndex={0}
        role="button"
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onKeyDown={(event) => {
          if (event.key === " " || event.key === "Enter") {
            event.preventDefault()
            toggle()
          }
        }}
        className={cn(
          "block aspect-video w-full cursor-pointer rounded-sm border border-border bg-background",
          className,
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-sm border border-border bg-background/80 px-1.5 py-0.5 font-mono text-[11px] text-foreground transition-opacity duration-150 ease-out",
          playing ? "opacity-0 group-hover:opacity-100" : "opacity-100",
        )}
      >
        {playing ? (
          <Pause className="size-3 shrink-0" strokeWidth={1.75} />
        ) : (
          <Play className="size-3 shrink-0" strokeWidth={1.75} />
        )}
        {playing ? "Pause" : "Play"}
      </span>
    </div>
  )
}
