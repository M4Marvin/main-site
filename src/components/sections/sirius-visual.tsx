import { ArrowRight } from "lucide-react"
import { useState } from "react"

const BROKERS = [
  { id: "BRK-01", assets: "Metals (Gold, Silver)" },
  { id: "BRK-02", assets: "Crypto (BTC, ETH)" },
  { id: "BRK-03", assets: "Energy (Crude Oil, Spot Brent)" },
  { id: "BRK-04", assets: "Forex (EURUSD + majors)" },
  { id: "BRK-05", assets: "Multi-asset cross-broker" },
] as const

const HOSTS_PER_BROKER = 10

const PIPELINE_STAGES = [
  { step: "01", title: "Signal Sources", detail: "TradingView webhooks + proprietary feeds" },
  { step: "02", title: "Cloudflare Edge", detail: "IP allowlist · only verified origins" },
  {
    step: "03",
    title: "The Ingestor",
    detail: "Only internet-facing host · auth, idempotency, rate limit, correlation IDs",
  },
  {
    step: "04",
    title: "Execution & Desk UI",
    detail: "50 Windows MT5 hosts + TanStack Start monitoring dashboard",
  },
] as const

const ARCH_DETAIL =
  "custom mt5-client OOP wrapper · dynamic sizing · circuit breakers · dual local + Postgres log"

export function SiriusVisual() {
  const [view, setView] = useState<"cluster" | "matrix" | "pipeline">("cluster")
  const [selected, setSelected] = useState(0)
  const active = BROKERS[selected]

  return (
    <div className="surface-card rounded-sm p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-foreground uppercase">
          <span className="signal-dot" aria-hidden="true" />
          Sirius Execution Topology
        </span>
        <div className="flex items-center gap-1 rounded-sm border border-border bg-background p-0.5">
          <button
            type="button"
            aria-pressed={view === "cluster"}
            onClick={() => setView("cluster")}
            className={`segment-btn rounded-sm px-2.5 py-1 font-mono text-[11px] tracking-[0.02em] ${
              view === "cluster" ? "bg-surface-elevated text-foreground" : "text-muted-foreground"
            }`}
          >
            3D Cluster
          </button>
          <button
            type="button"
            aria-pressed={view === "matrix"}
            onClick={() => setView("matrix")}
            className={`segment-btn rounded-sm px-2.5 py-1 font-mono text-[11px] tracking-[0.02em] ${
              view === "matrix" ? "bg-surface-elevated text-foreground" : "text-muted-foreground"
            }`}
          >
            50-Host Matrix
          </button>
          <button
            type="button"
            aria-pressed={view === "pipeline"}
            onClick={() => setView("pipeline")}
            className={`segment-btn rounded-sm px-2.5 py-1 font-mono text-[11px] tracking-[0.02em] ${
              view === "pipeline" ? "bg-surface-elevated text-foreground" : "text-muted-foreground"
            }`}
          >
            Signal Pipeline
          </button>
        </div>
      </div>

      {view === "cluster" ? (
        <div className="relative mt-3 overflow-hidden rounded-sm border border-border bg-background">
          <img
            src="/sirius-card.webp"
            alt="Anodized 50-host execution cluster fed by an isolated front ingestor monolith across five broker lanes"
            width={1600}
            height={900}
            className="block h-auto w-full"
          />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 px-3 pt-2.5 pb-2.5 font-mono text-[10px] tabular-nums text-muted-foreground">
            <span>50 AWS WINDOWS MT5 HOSTS · 5 BROKERS · 20–25 ASSETS</span>
            <span>200 MS · 4 MOS ZERO DOWNTIME</span>
          </div>
        </div>
      ) : view === "matrix" ? (
        <>
          <div className="mt-3 flex flex-col gap-1.5">
            {BROKERS.map((broker, i) => {
              const isActive = i === selected
              return (
                <button
                  key={broker.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelected(i)}
                  className={`flex w-full items-center gap-3 rounded-sm border px-2 py-1.5 text-left transition-[border-color,background-color,color] duration-150 ease-out ${
                    isActive
                      ? "border-border-strong bg-surface-elevated"
                      : "border-border bg-background"
                  }`}
                >
                  <span
                    className={`w-14 shrink-0 font-mono text-[10px] tabular-nums ${
                      isActive ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {broker.id}
                  </span>
                  <span className="flex min-w-0 flex-1 items-center gap-1" aria-hidden="true">
                    {Array.from({ length: HOSTS_PER_BROKER }, (_, host) => (
                      <span
                        key={host}
                        className={`h-4 flex-1 rounded-full border ${
                          isActive ? "border-signal/50 bg-signal/25" : "border-border bg-border/50"
                        }`}
                      />
                    ))}
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5 font-mono text-[10px] tabular-nums text-muted-foreground">
                    {isActive && <span className="signal-dot" aria-hidden="true" />}
                    10 hosts
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-3 rounded-sm border border-border bg-background px-3 py-2.5 font-mono text-[11px] leading-relaxed text-muted-foreground">
            <p className="text-foreground">{active.id} · 10 AWS Windows MT5 hosts</p>
            <p className="mt-1">{active.assets}</p>
            <p className="mt-1">{ARCH_DETAIL}</p>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-2.5 font-mono text-[10px] tabular-nums text-muted-foreground">
            <span>50 AWS WINDOWS MT5 HOSTS · 5 BROKERS · 20–25 ASSETS</span>
            <span>200 MS · 4 MOS ZERO DOWNTIME</span>
          </div>
        </>
      ) : (
        <ol className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {PIPELINE_STAGES.map((stage) => (
            <li key={stage.step} className="rounded-sm border border-border bg-background p-3">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-foreground uppercase">
                <span className="tabular-nums text-muted-foreground">{stage.step}</span>
                <ArrowRight
                  className="size-3.5 shrink-0 text-signal"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{stage.title}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{stage.detail}</p>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
