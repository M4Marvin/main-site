import { ArrowDown, ArrowRight } from "lucide-react"

type FlowStep = { index: string; title: string; note: string }

const REBUILD_STEPS: FlowStep[] = [
  { index: "01", title: "Raw Client Data", note: "duplicated, unstructured" },
  { index: "02", title: "Schema & Migration", note: "PostgreSQL, dedupe" },
  { index: "03", title: "Vector & Search", note: "pgvector, Meilisearch, MongoDB" },
  { index: "04", title: "Agent Workflows", note: "OpenCode, MCP, RAG, OTel" },
]

function CompactFlow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {steps.map((step, i) => (
        <li
          key={step.index}
          className="rounded-sm border border-border-strong/80 bg-background px-3.5 py-3"
        >
          <p className="flex items-center font-mono text-[10px] tabular-nums text-muted-foreground">
            {step.index}
            {i % 2 === 0 && i < steps.length - 1 && (
              <ArrowRight
                className="ml-1 hidden size-3 text-foreground sm:block"
                strokeWidth={2}
                aria-hidden="true"
              />
            )}
          </p>
          <p className="mt-1 text-sm font-medium tracking-[-0.015em] text-foreground whitespace-nowrap">
            {step.title}
          </p>
          <p className="mt-1 font-mono text-[11px] text-chart-2">{step.note}</p>
        </li>
      ))}
    </ol>
  )
}

function Flow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="grid grid-cols-1 gap-2 sm:grid-cols-4 sm:gap-3">
      {steps.map((step, i) => (
        <li key={step.index} className="relative">
          <div className="flex h-full flex-col justify-center rounded-sm border border-border-strong/80 bg-background px-3.5 py-4">
            <p className="font-mono text-[10px] tabular-nums text-muted-foreground">{step.index}</p>
            <p className="mt-1 text-sm font-medium tracking-[-0.015em] text-foreground">
              {step.title}
            </p>
            <p className="mt-1 font-mono text-[11px] text-chart-2">{step.note}</p>
          </div>
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              className="pipeline-arrow flex justify-center py-0.5 sm:absolute sm:top-1/2 sm:right-0 sm:z-10 sm:translate-x-1/2 sm:-translate-y-1/2 sm:py-0"
            >
              <span className="flex size-6 items-center justify-center rounded-full border border-border-strong bg-surface-elevated font-mono text-xs font-medium text-foreground">
                <ArrowDown
                  className="size-3.5 text-foreground sm:hidden"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <ArrowRight
                  className="hidden size-3.5 text-foreground sm:block"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}

/** The Morphotech four-stage rebuild diagram, on the home page Work list. */
export function RebuildFlow({ compact = false }: { compact?: boolean }) {
  return (
    <div>
      {compact ? <CompactFlow steps={REBUILD_STEPS} /> : <Flow steps={REBUILD_STEPS} />}
      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div className="rounded-sm border border-border bg-background px-3.5 py-2.5">
          <p className="font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase">
            LEGAL DEFECT PIPELINE
          </p>
          <p className="mt-1 font-mono text-xs tabular-nums text-foreground">
            days–weeks{" "}
            <ArrowRight
              className="inline-block size-3 align-text-bottom"
              strokeWidth={1.75}
              aria-hidden="true"
            />{" "}
            1–2 days · ~40% less case time
          </p>
        </div>
        <div className="rounded-sm border border-border bg-background px-3.5 py-2.5">
          <p className="font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase">
            MECHANICAL REVIEW PIPELINE
          </p>
          <p className="mt-1 font-mono text-xs tabular-nums text-foreground">
            ~3 weeks{" "}
            <ArrowRight
              className="inline-block size-3 align-text-bottom"
              strokeWidth={1.75}
              aria-hidden="true"
            />{" "}
            2–4 days · 80–90% faster
          </p>
        </div>
      </div>
    </div>
  )
}
