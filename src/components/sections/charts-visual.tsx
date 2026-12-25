import { useEffect, useRef, useState } from "react"
import type { PointerEvent } from "react"

const DEFAULT_TELEMETRY = "BTCUSDT · 1m · Footprint · Hover chart for 2-layer crosshair"
const MONO = '"IBM Plex Mono", ui-monospace, monospace'

const TIMES = ["14:01", "14:02", "14:03", "14:04", "14:05", "14:06", "14:07", "14:08", "14:09"]

type CandleSeed = { o: number; c: number; h: number; l: number }

const CANDLE_SEEDS: CandleSeed[] = [
  { o: 62300, c: 62380, h: 62430, l: 62260 },
  { o: 62380, c: 62420, h: 62470, l: 62340 },
  { o: 62420, c: 62370, h: 62460, l: 62320 },
  { o: 62370, c: 62460, h: 62500, l: 62350 },
  { o: 62460, c: 62530, h: 62580, l: 62430 },
  { o: 62530, c: 62490, h: 62560, l: 62460 },
  { o: 62490, c: 62540, h: 62590, l: 62470 },
  { o: 62540, c: 62620, h: 62660, l: 62520 },
  { o: 62620, c: 62560, h: 62640, l: 62530 },
]

type FootprintLevel = { price: number; bid: number; ask: number }

type Candle = {
  time: string
  open: number
  close: number
  high: number
  low: number
  levels: FootprintLevel[]
  poc: number
  bid: number
  ask: number
  delta: number
}

function buildCandles(): Candle[] {
  return CANDLE_SEEDS.map((seed, i) => {
    const levels: FootprintLevel[] = Array.from({ length: 5 }, (_, j) => ({
      price: Math.round(seed.l + ((seed.h - seed.l) * (j + 0.5)) / 5),
      bid: 260 + ((i * 37 + j * 53 + 11) % 11) * 90,
      ask: 300 + ((i * 61 + j * 29 + 7) % 13) * 100,
    }))
    let poc = 0
    levels.forEach((level, j) => {
      if (level.bid + level.ask > levels[poc].bid + levels[poc].ask) poc = j
    })
    const bid = levels.reduce((sum, level) => sum + level.bid, 0)
    const ask = levels.reduce((sum, level) => sum + level.ask, 0)
    return {
      time: TIMES[i],
      open: seed.o,
      close: seed.c,
      high: seed.h,
      low: seed.l,
      levels,
      poc,
      bid,
      ask,
      delta: ask - bid,
    }
  })
}

const CANDLES = buildCandles()

type Geometry = {
  w: number
  h: number
  dpr: number
  padL: number
  padT: number
  axisW: number
  plotW: number
  plotH: number
  slot: number
  deltaTop: number
  deltaH: number
  timeY: number
  pMin: number
  pMax: number
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value))
}

function yOf(price: number, g: Geometry) {
  return g.padT + ((g.pMax - price) / (g.pMax - g.pMin)) * g.plotH
}

function pOf(y: number, g: Geometry) {
  return g.pMax - ((y - g.padT) / g.plotH) * (g.pMax - g.pMin)
}

function formatVol(value: number) {
  const abs = Math.abs(value)
  const sign = value < 0 ? "-" : ""
  if (abs >= 1000) return `${sign}${(abs / 1000).toFixed(1)}K`
  return `${sign}${Math.round(abs)}`
}

function paintBase(ctx: CanvasRenderingContext2D, w: number, h: number, dpr: number): Geometry {
  const padL = 10
  const axisW = 56
  const padT = 10
  const axisB = 18
  const deltaH = Math.max(26, (h - padT - axisB) * 0.18)
  const plotH = Math.max(40, h - padT - axisB - deltaH - 10)
  const plotW = Math.max(60, w - padL - axisW)
  const slot = plotW / CANDLES.length
  const deltaTop = padT + plotH + 10
  const timeY = deltaTop + deltaH

  let pMin = Math.min(...CANDLES.map((candle) => candle.low))
  let pMax = Math.max(...CANDLES.map((candle) => candle.high))
  const pad = (pMax - pMin) * 0.08
  pMin -= pad
  pMax += pad

  const g: Geometry = {
    w,
    h,
    dpr,
    padL,
    padT,
    axisW,
    plotW,
    plotH,
    slot,
    deltaTop,
    deltaH,
    timeY,
    pMin,
    pMax,
  }

  const xOf = (i: number) => padL + (i + 0.5) * slot

  ctx.clearRect(0, 0, w, h)
  ctx.fillStyle = "#09090b"
  ctx.fillRect(0, 0, w, h)

  // Main price pane, clipped to its plot rect.
  ctx.save()
  ctx.beginPath()
  ctx.rect(padL, padT, plotW, plotH)
  ctx.clip()

  ctx.lineWidth = 1
  ctx.strokeStyle = "#18181b"
  for (let i = 0; i <= CANDLES.length; i++) {
    const x = Math.round(padL + i * slot) + 0.5
    ctx.beginPath()
    ctx.moveTo(x, padT)
    ctx.lineTo(x, padT + plotH)
    ctx.stroke()
  }
  ctx.strokeStyle = "#222227"
  for (let k = 0; k <= 4; k++) {
    const y = Math.round(padT + (plotH * k) / 4) + 0.5
    ctx.beginPath()
    ctx.moveTo(padL, y)
    ctx.lineTo(padL + plotW, y)
    ctx.stroke()
  }

  const bands = CANDLES.map((_, i) => {
    const win = CANDLES.slice(Math.max(0, i - 3), i + 1).map((candle) => candle.close)
    const avg = win.reduce((sum, value) => sum + value, 0) / win.length
    const variance = win.reduce((sum, value) => sum + (value - avg) ** 2, 0) / win.length
    const dev = Math.max(Math.sqrt(variance), 80)
    return { mid: avg, upper: avg + dev * 2, lower: avg - dev * 2 }
  })

  // Bollinger band fill + curves.
  ctx.beginPath()
  bands.forEach((band, i) => {
    const x = xOf(i)
    const y = yOf(band.upper, g)
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  })
  for (let i = bands.length - 1; i >= 0; i--) {
    ctx.lineTo(xOf(i), yOf(bands[i].lower, g))
  }
  ctx.closePath()
  ctx.fillStyle = "#60a5fa12"
  ctx.fill()

  ctx.lineWidth = 1
  ctx.strokeStyle = "#60a5fa55"
  for (const key of ["upper", "lower"] as const) {
    ctx.beginPath()
    bands.forEach((band, i) => {
      const x = xOf(i)
      const y = yOf(band[key], g)
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.stroke()
  }
  ctx.strokeStyle = "#60a5fa33"
  ctx.beginPath()
  bands.forEach((band, i) => {
    const x = xOf(i)
    const y = yOf(band.mid, g)
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  })
  ctx.stroke()

  // Translucent imbalance zones extending rightward.
  const zones = [
    { candle: 3, level: 3, to: 7, color: "#34d3991f" },
    { candle: 5, level: 1, to: 8, color: "#f871711f" },
  ]
  for (const zone of zones) {
    const candle = CANDLES[zone.candle]
    const level = candle.levels[zone.level]
    const stepPx = ((candle.high - candle.low) / candle.levels.length / (pMax - pMin)) * plotH
    const cellH = Math.max(3, stepPx)
    const yc = yOf(level.price, g)
    ctx.fillStyle = zone.color
    ctx.fillRect(
      padL + zone.candle * slot,
      yc - cellH / 2,
      (zone.to - zone.candle + 1) * slot,
      cellH,
    )
  }

  let maxVol = 1
  for (const candle of CANDLES) {
    for (const level of candle.levels) {
      maxVol = Math.max(maxVol, level.bid, level.ask)
    }
  }

  let pocCandle = 0
  let pocLevel = 0
  let pocVol = -1
  CANDLES.forEach((candle, ci) => {
    candle.levels.forEach((level, li) => {
      const total = level.bid + level.ask
      if (total > pocVol) {
        pocVol = total
        pocCandle = ci
        pocLevel = li
      }
    })
  })

  const cw = slot * 0.62
  CANDLES.forEach((candle, ci) => {
    const cx = xOf(ci)
    const xL = cx - cw / 2
    const xR = cx + cw / 2

    ctx.strokeStyle = "#52525b"
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(cx, yOf(candle.high, g))
    ctx.lineTo(cx, yOf(candle.low, g))
    ctx.stroke()

    ctx.strokeStyle = "#a1a1aa"
    ctx.beginPath()
    ctx.moveTo(cx, yOf(candle.open, g))
    ctx.lineTo(cx, yOf(candle.close, g))
    ctx.stroke()

    const stepPx = ((candle.high - candle.low) / candle.levels.length / (pMax - pMin)) * plotH
    const cellH = Math.max(2, stepPx * 0.84)
    const half = cw / 2

    candle.levels.forEach((level, li) => {
      const yc = yOf(level.price, g)
      const bidW = Math.max(1, half * (0.25 + 0.75 * (level.bid / maxVol)))
      const askW = Math.max(1, half * (0.25 + 0.75 * (level.ask / maxVol)))

      ctx.fillStyle = "#7f1d1d44"
      ctx.fillRect(xL, yc - cellH / 2, bidW, cellH)
      ctx.strokeStyle = "#f8717155"
      ctx.lineWidth = 0.75
      ctx.strokeRect(xL + 0.5, yc - cellH / 2 + 0.5, Math.max(1, bidW - 1), Math.max(1, cellH - 1))

      ctx.fillStyle = "#064e3b55"
      ctx.fillRect(xR - askW, yc - cellH / 2, askW, cellH)
      ctx.strokeStyle = "#34d39955"
      ctx.strokeRect(
        xR - askW + 0.5,
        yc - cellH / 2 + 0.5,
        Math.max(1, askW - 1),
        Math.max(1, cellH - 1),
      )

      if (li === candle.poc) {
        ctx.strokeStyle = "#fafafa"
        ctx.lineWidth = 1
        ctx.strokeRect(xL - 1, yc - cellH / 2 - 1, cw + 2, cellH + 2)
      }
    })
  })

  const pocPx = CANDLES[pocCandle].levels[pocLevel]
  const pocY = yOf(pocPx.price, g)
  ctx.save()
  ctx.strokeStyle = "#a1a1aa"
  ctx.lineWidth = 1
  ctx.setLineDash([4, 3])
  ctx.beginPath()
  ctx.moveTo(xOf(pocCandle) + cw / 2 + 2, pocY)
  ctx.lineTo(padL + plotW, pocY)
  ctx.stroke()
  ctx.restore()

  ctx.restore()

  // Divider and price axis labels.
  ctx.strokeStyle = "#18181b"
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(padL + plotW + 0.5, padT)
  ctx.lineTo(padL + plotW + 0.5, timeY)
  ctx.stroke()

  ctx.fillStyle = "#a1a1aa"
  ctx.font = `10px ${MONO}`
  ctx.textAlign = "right"
  ctx.textBaseline = "middle"
  for (let k = 0; k <= 4; k++) {
    const y = padT + (plotH * k) / 4
    ctx.fillText(Math.round(pOf(y, g)).toLocaleString("en-US"), padL + plotW + axisW - 5, y)
  }

  // Volume delta pane.
  ctx.save()
  ctx.beginPath()
  ctx.rect(padL, deltaTop, plotW, deltaH)
  ctx.clip()

  ctx.strokeStyle = "#18181b"
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(padL, Math.round(deltaTop) + 0.5)
  ctx.lineTo(padL + plotW, Math.round(deltaTop) + 0.5)
  ctx.stroke()

  const baseline = deltaTop + deltaH / 2
  ctx.strokeStyle = "#27272a"
  ctx.beginPath()
  ctx.moveTo(padL, Math.round(baseline) + 0.5)
  ctx.lineTo(padL + plotW, Math.round(baseline) + 0.5)
  ctx.stroke()

  const maxAbsDelta = Math.max(1, ...CANDLES.map((candle) => Math.abs(candle.delta)))
  CANDLES.forEach((candle, ci) => {
    const cx = xOf(ci)
    const barW = slot * 0.5
    const barH = (Math.abs(candle.delta) / maxAbsDelta) * (deltaH / 2 - 3)
    ctx.fillStyle = candle.delta >= 0 ? "#34d39988" : "#f8717188"
    if (candle.delta >= 0) ctx.fillRect(cx - barW / 2, baseline - barH, barW, barH)
    else ctx.fillRect(cx - barW / 2, baseline, barW, barH)
  })
  ctx.restore()

  // Time axis labels.
  ctx.fillStyle = "#a1a1aa"
  ctx.font = `9px ${MONO}`
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  CANDLES.forEach((candle, ci) => {
    ctx.fillText(candle.time, xOf(ci), timeY + 10)
  })

  return g
}

function drawOverlay(ctx: CanvasRenderingContext2D, g: Geometry, px: number, py: number): Candle {
  ctx.setTransform(g.dpr, 0, 0, g.dpr, 0, 0)
  ctx.clearRect(0, 0, g.w, g.h)

  const x = clamp(px, g.padL, g.padL + g.plotW)
  const y = clamp(py, g.padT, g.padT + g.plotH)
  const idx = clamp(Math.floor((x - g.padL) / g.slot), 0, CANDLES.length - 1)
  const candle = CANDLES[idx]
  const cx = g.padL + (idx + 0.5) * g.slot

  // Hovered candle column outline.
  ctx.strokeStyle = "#3f3f46"
  ctx.lineWidth = 1
  ctx.strokeRect(g.padL + idx * g.slot + 1, g.padT + 1, g.slot - 2, g.plotH - 2)

  // Dashed crosshair.
  ctx.save()
  ctx.strokeStyle = "#71717a"
  ctx.lineWidth = 1
  ctx.setLineDash([3, 3])
  ctx.beginPath()
  ctx.moveTo(cx, g.padT)
  ctx.lineTo(cx, g.timeY)
  ctx.moveTo(g.padL, y)
  ctx.lineTo(g.padL + g.plotW, y)
  ctx.stroke()
  ctx.restore()

  const price = Math.round(pOf(y, g))
  const pillW = g.axisW - 6
  const pillH = 16
  const pillY = clamp(y - pillH / 2, g.padT, g.padT + g.plotH - pillH)
  ctx.fillStyle = "#18181b"
  ctx.strokeStyle = "#52525b"
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.rect(g.padL + g.plotW + 3, pillY, pillW, pillH)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = "#fafafa"
  ctx.font = `10px ${MONO}`
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillText(price.toLocaleString("en-US"), g.padL + g.plotW + 3 + pillW / 2, pillY + pillH / 2)

  const timeLabel = candle.time
  const timeW = ctx.measureText(timeLabel).width + 10
  const timeX = clamp(cx - timeW / 2, g.padL, g.padL + g.plotW - timeW)
  ctx.fillStyle = "#18181b"
  ctx.strokeStyle = "#52525b"
  ctx.beginPath()
  ctx.rect(timeX, g.timeY + 1, timeW, 14)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = "#fafafa"
  ctx.fillText(timeLabel, timeX + timeW / 2, g.timeY + 8)

  return candle
}

export function ChartsVisual() {
  const [view, setView] = useState<"canvas" | "capture">("canvas")
  const containerRef = useRef<HTMLDivElement>(null)
  const baseCanvasRef = useRef<HTMLCanvasElement>(null)
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null)
  const telemetryRef = useRef<HTMLSpanElement>(null)
  const geomRef = useRef<Geometry | null>(null)
  const hoverRafRef = useRef<number | null>(null)

  useEffect(() => {
    if (view !== "canvas") return
    const container = containerRef.current
    const base = baseCanvasRef.current
    const overlay = overlayCanvasRef.current
    if (!container || !base || !overlay) return
    let resizeRaf = 0

    const sync = () => {
      const rect = container.getBoundingClientRect()
      if (rect.width < 1 || rect.height < 1) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      for (const canvas of [base, overlay]) {
        canvas.width = Math.max(1, Math.round(rect.width * dpr))
        canvas.height = Math.max(1, Math.round(rect.height * dpr))
      }
      const ctx = base.getContext("2d")
      if (!ctx) return
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      geomRef.current = paintBase(ctx, rect.width, rect.height, dpr)
      const overlayCtx = overlay.getContext("2d")
      if (overlayCtx) {
        overlayCtx.setTransform(1, 0, 0, 1, 0, 0)
        overlayCtx.clearRect(0, 0, overlay.width, overlay.height)
      }
    }

    sync()
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf)
      resizeRaf = requestAnimationFrame(sync)
    })
    observer.observe(container)
    return () => {
      cancelAnimationFrame(resizeRaf)
      observer.disconnect()
      geomRef.current = null
    }
  }, [view])

  useEffect(() => {
    return () => {
      if (hoverRafRef.current !== null) cancelAnimationFrame(hoverRafRef.current)
    }
  }, [])

  const handlePointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    const geom = geomRef.current
    const overlay = overlayCanvasRef.current
    if (!geom || !overlay) return
    const rect = overlay.getBoundingClientRect()
    const px = event.clientX - rect.left
    const py = event.clientY - rect.top
    if (hoverRafRef.current !== null) cancelAnimationFrame(hoverRafRef.current)
    hoverRafRef.current = requestAnimationFrame(() => {
      const currentGeom = geomRef.current
      const currentOverlay = overlayCanvasRef.current
      if (!currentGeom || !currentOverlay) return
      const ctx = currentOverlay.getContext("2d")
      if (!ctx) return
      const candle = drawOverlay(ctx, currentGeom, px, py)
      if (telemetryRef.current) {
        const sign = candle.delta >= 0 ? "+" : ""
        telemetryRef.current.textContent = `BTCUSDT · 1m · Footprint · ${candle.time} · Bid ${formatVol(candle.bid)} · Ask ${formatVol(candle.ask)} · Delta ${sign}${formatVol(candle.delta)}`
      }
    })
  }

  const handlePointerLeave = () => {
    if (hoverRafRef.current !== null) {
      cancelAnimationFrame(hoverRafRef.current)
      hoverRafRef.current = null
    }
    const geom = geomRef.current
    const overlay = overlayCanvasRef.current
    if (overlay) {
      const ctx = overlay.getContext("2d")
      if (ctx) {
        if (geom) {
          ctx.setTransform(geom.dpr, 0, 0, geom.dpr, 0, 0)
          ctx.clearRect(0, 0, geom.w, geom.h)
        } else {
          ctx.setTransform(1, 0, 0, 1, 0, 0)
          ctx.clearRect(0, 0, overlay.width, overlay.height)
        }
      }
    }
    if (telemetryRef.current) telemetryRef.current.textContent = DEFAULT_TELEMETRY
  }

  return (
    <div className="surface-card rounded-sm p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-foreground uppercase">
          <span className="signal-dot" aria-hidden="true" />
          Multi-Canvas Specimen
        </span>
        <div className="flex items-center gap-1 rounded-sm border border-border bg-background p-0.5">
          <button
            type="button"
            aria-pressed={view === "canvas"}
            onClick={() => setView("canvas")}
            className={`segment-btn rounded-sm px-2 py-1 font-mono text-[10px] tracking-[0.02em] ${
              view === "canvas" ? "bg-surface-elevated text-foreground" : "text-muted-foreground"
            }`}
          >
            Interactive Canvas
          </button>
          <button
            type="button"
            aria-pressed={view === "capture"}
            onClick={() => setView("capture")}
            className={`segment-btn rounded-sm px-2 py-1 font-mono text-[10px] tracking-[0.02em] ${
              view === "capture" ? "bg-surface-elevated text-foreground" : "text-muted-foreground"
            }`}
          >
            App Capture
          </button>
        </div>
      </div>

      {view === "canvas" ? (
        <>
          <div className="mt-3 mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tabular-nums text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="signal-dot" aria-hidden="true" />
              2-Layer Canvas
            </span>
            <span ref={telemetryRef}>{DEFAULT_TELEMETRY}</span>
          </div>
          <div
            ref={containerRef}
            style={{ aspectRatio: "16 / 10" }}
            className="relative w-full overflow-hidden rounded-sm border border-border bg-background"
          >
            <canvas
              ref={baseCanvasRef}
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
            />
            <canvas
              ref={overlayCanvasRef}
              role="img"
              aria-label="Interactive footprint chart. Move the pointer over the chart to inspect candle bid, ask, and delta."
              className="absolute inset-0 h-full w-full cursor-crosshair"
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
            />
          </div>
        </>
      ) : (
        <img
          src="https://files.m4marvin.com/media/charts_app/1.png"
          alt="mFinancialCharts production footprint chart with imbalance zones, Bollinger Bands, and ROC pane"
          width={1600}
          height={950}
          decoding="async"
          className="mt-3 h-auto w-full rounded-sm border border-border bg-background"
        />
      )}
    </div>
  )
}
