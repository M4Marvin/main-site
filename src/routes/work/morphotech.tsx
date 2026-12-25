import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Typeset } from "@/components/ui/typeset"
import { RebuildFlow } from "@/components/sections/signal-flow"

export const Route = createFileRoute("/work/morphotech")({
  component: MorphotechPage,
})

function MorphotechPage() {
  return (
    <main id="main" tabIndex={-1} className="pb-8">
      <Typeset>
        <p className="mb-4">
          <Link to="/" className="inline-action-link font-mono text-xs">
            <ArrowLeft
              className="back-hint size-3.5 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="link-label">Home</span>
          </Link>
        </p>

        <h1>Morphotech Data — Client Data &amp; AI Pipelines</h1>

        <p className="mt-2 !font-mono !text-xs !tracking-normal !text-muted-foreground">
          Senior Software Engineer · Morphotech Data · Remote · Apr 2026 – Present
        </p>

        <p>
          Embedded and dedicated per client, leading a small team of mid-level and junior engineers
          across two delivered B2B engagements. Every engagement starts by rebuilding messy,
          duplicated operational data before wiring AI agents, retrieval pipelines, and client web
          applications. Client names remain confidential under NDA; this writeup covers the verified
          engineering shape and outcomes.
        </p>

        <figure className="my-8 not-prose">
          <div className="surface-card rounded-sm p-4 sm:p-5">
            <RebuildFlow />
          </div>
          <figcaption className="mt-2 font-mono text-xs text-muted-foreground">
            From duplicated operational records to clean schemas, retrieval stores, and agent-ready
            client applications.
          </figcaption>
        </figure>

        <h2>Stage 1: Data Rebuild Before AI</h2>

        <p>
          Duplicate entities and broken relational schemas derail agent workflows. An agent that
          reads the same company under two spellings, orphaned contacts, or rows that no longer
          match the business produces confident nonsense. Before any model or retrieval layer goes
          in, I rebuild the relational schema, deduplicate records with stable keys, migrate history
          intact, and index the cleaned data into PostgreSQL/pgvector, Meilisearch, and MongoDB.
        </p>

        <h2>Engagement 1 — Court-Filing Defect &amp; Case-Notes Pipeline (Indian Law Firm)</h2>

        <p>
          Accelerated court-filing defect detection from <strong>days–weeks to 1–2 days</strong> and
          saved <strong>~40% case time</strong> via automated neutral and bias-aware case summaries.
          Built event-driven Drive file detection on a <strong>modified OpenCode server</strong> (
          <code>Code Mode</code>, <code>MCP servers</code>) that triggers automatic ingestion and
          summary generation, combining semantic Indian-law rule checking, visual defect checking
          with automated image correction, and RAG over <strong>PostgreSQL / pgvector</strong>,{" "}
          <strong>Meilisearch</strong>, and <strong>MongoDB</strong> with <strong>Claude</strong>{" "}
          and <strong>GPT</strong>.
        </p>

        <h2>
          Engagement 2 — Management Review &amp; AI Asset Platform (Mechanical-Services Client)
        </h2>

        <p>
          Accelerated senior management review cycles from{" "}
          <strong>~3 weeks to 2–4 days (80–90% faster)</strong>, significantly reduced IT ticket
          volumes, and streamlined security operations. Built the platform behind those outcomes
          with distributed AI, RAG, and MLOps workflows across{" "}
          <strong>PostgreSQL / pgvector</strong>, <strong>Meilisearch</strong>,{" "}
          <strong>MongoDB</strong>, <strong>LangChain</strong>, and <strong>OpenTelemetry</strong>{" "}
          on <strong>Docker</strong> and <strong>AWS</strong>, plus client-facing AI web
          applications and a distributed AI asset platform shipped with{" "}
          <strong>TanStack Start</strong>, <strong>AI SDK</strong>, <strong>Bun</strong>,{" "}
          <strong>Angular</strong>, and <strong>MCP servers</strong>.
        </p>

        <h2>Ownership</h2>

        <p>
          End-to-end design, development, deployment (client infrastructure or AWS), OpenTelemetry
          observability, and team delivery across both engagements.
        </p>

        <p>
          I also built the public company site at{" "}
          <a
            href="https://morphotechdata.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-action-link"
          >
            <span className="link-label">morphotechdata.com</span>
            <ArrowUpRight
              className="ext-hint inline-block size-3.5 align-text-bottom"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
          .
        </p>

        <p>
          For the deeper technical work, see <Link to="/work/sirius">Sirius</Link> and{" "}
          <Link to="/work/charts">mFinancialCharts</Link>.
        </p>
      </Typeset>
    </main>
  )
}
