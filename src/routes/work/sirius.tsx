import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowLeft } from "lucide-react"
import { Typeset } from "@/components/ui/typeset"
import { DemoVideo } from "@/components/ui/demo-video"
import { profile } from "@/lib/portfolio-data"

export const Route = createFileRoute("/work/sirius")({
  component: SiriusPage,
})

function SiriusPage() {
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

        <h1>Sirius — Algorithmic Trading Infrastructure</h1>

        <p className="mt-2 !font-mono !text-xs !tracking-normal !text-muted-foreground">
          Algorithmic Trading Infrastructure Engineer · Sirius International Holding
        </p>
        <p className="!mt-1 !font-mono !text-xs !tracking-normal !text-muted-foreground">
          Abu Dhabi, UAE · Apr 2025 – Feb 2026
        </p>

        <p>
          Signals in, orders out in 200 ms end to end. Traders design the strategies; I built the
          platform that executes them.
        </p>

        <div className="surface-card rounded-sm grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border my-6 not-prose">
          <div className="px-4 py-3">
            <div className="font-mono text-lg text-foreground">200 ms</div>
            <div className="mt-1 font-mono text-xs text-muted-foreground">signal-to-trade</div>
          </div>
          <div className="px-4 py-3">
            <div className="font-mono text-lg text-foreground">5,000+</div>
            <div className="mt-1 font-mono text-xs text-muted-foreground">avg daily trades</div>
          </div>
          <div className="px-4 py-3">
            <div className="font-mono text-lg text-foreground">106,185+</div>
            <div className="mt-1 font-mono text-xs text-muted-foreground">signals processed</div>
          </div>
          <div className="px-4 py-3">
            <div className="font-mono text-lg text-foreground">4 months</div>
            <div className="mt-1 font-mono text-xs text-muted-foreground">
              zero downtime (of 10 mo)
            </div>
          </div>
        </div>

        <h2>What I owned</h2>

        <p>
          Traders designed the strategy logic — grids, pyramiding, reversals. I did not. As the
          second engineering hire, I built the core execution engine, the internet-facing signal
          ingestor, and the live monitoring dashboard solo. The ingestor is Cloudflare IP-restricted
          and handles idempotent signal routing, rate limiting, caching, and correlation IDs. I
          built the AWS VPC, certificates, and Cloudflare filtering with one coworker. Over the
          tenure I onboarded 6 engineers (3 trained personally).
        </p>

        <figure className="my-8 not-prose">
          <DemoVideo title="Sirius — algorithmic trading infrastructure, 10 second architectural walkthrough" />
          <figcaption className="mx-auto mt-2 max-w-[34rem] text-center font-mono text-xs text-muted-foreground">
            Architectural walkthrough (10s, looping, silent): Cloudflare ingress → The Ingestor
            (auth · validate · rate limit) → 5 broker rails → 50 Windows MT5 hosts on AWS.
          </figcaption>
        </figure>

        <h2>The constraint</h2>

        <p>
          The MetaTrader 5 Python API is clunky, old, and unreliable — no robust trading system can
          sit directly on it. I designed a custom <code>mt5-client</code> OOP Python wrapper by
          hand: full error handling, price and spread conditions. It became essential to the
          platform&apos;s reliability.
        </p>

        <h2>200ms</h2>

        <p>
          Signal-to-trade is the interval from a signal arriving at the ingestor (authenticated and
          validated) to the execution engine submitting the order to the broker API. End-to-end
          latency is 200 ms across production; p50 and p95 are lower. It is not exchange round-trip,
          and it is not fill confirmation. 5,000+ trades a day average; 106,185+ signals processed
          across the platform. That is roughly 480 signals a weekday; each signal fans out across
          the 50 Windows MT5 hosts, producing the 5,000+ daily trades. A signal is not an order and
          not a fill. Holding periods run from a few hours up to five days, Monday through Friday.
        </p>

        <h2>Core trading engine</h2>

        <ul>
          <li>Executes trades per algorithm from raw signals.</li>
          <li>
            Risk controls at every layer: dynamic position sizing, circuit breakers, multi-channel
            alerting.
          </li>
          <li>Every signal carries a correlation ID traceable end-to-end.</li>
          <li>Dual logging — on-system + Postgres.</li>
        </ul>

        <h2>The Ingestor</h2>

        <p>
          The only server exposed to the internet. It receives TradingView webhooks plus proprietary
          signal sources, authenticates, validates, and routes each signal to the correct execution
          system. Routing is exposed as a REST API, and the ingestor accepts traffic only from
          Cloudflare IPs.
        </p>

        <h2>Trading dashboard</h2>

        <p>
          Live monitoring and control, still in daily use at the desk. Execution reports,
          signal-quality stats, strategy performance, inter-strategy correlation. Deliberately
          dynamic — new stat views without rework. Built with TanStack Start, TanStack Query,
          Tailwind, Polars via Python, Parquet, and PostgreSQL.
        </p>

        <h2>Scale</h2>

        <ul>
          <li>
            50 Windows MT5 hosts — 50 Windows machines on AWS (MT5 Python is Windows-only), each
            running its own algorithm version on its own account.
          </li>
          <li>5 brokers, ~20–25 assets across metals, crypto, energy, forex.</li>
          <li>
            Zero downtime over a four-month window within the 10-month tenure (Apr 2025 – Feb 2026).
          </li>
        </ul>

        <p>
          This is an internal platform for a private company, so there is no public UI to click. The
          architecture above is the tour. For a system you can open, see the{" "}
          <Link to="/work/charts">charting engine</Link> — or email me at{" "}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>.
        </p>
      </Typeset>
    </main>
  )
}
