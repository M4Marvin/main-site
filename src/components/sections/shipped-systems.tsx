import { useState } from "react"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { profile, shippedSystems } from "@/lib/portfolio-data"
import { Reveal } from "@/components/ui/reveal"
import { cn } from "@/lib/utils"

function getSystem(slug: string) {
  const system = shippedSystems.find((item) => item.slug === slug)
  if (!system) throw new Error(`Unknown shipped system: ${slug}`)
  return system
}

const omamic = getSystem("omamic")
const swapdock = getSystem("swapdock")
const forgeFront = getSystem("forge-front")

const pipelineStages = [
  { name: "01 Oboe 1.11", detail: "omamic-phone · FullDuplexStream C++" },
  { name: "02 Opus 48kHz", detail: "opusic-c · 10 ms frames" },
  { name: "03 QUIC Dgram", detail: "quinn 0.11 · 1 bidi JSON ctrl" },
  { name: "04 Jitter + ASRC", detail: "32-slot buffer · rubato PI skew loop" },
  { name: "05 DeepFilterNet3", detail: "deep_filter + tract-onnx + RNNoise" },
  { name: "06 PipeWire / WASAPI", detail: "Native Linux PipeWire & Windows WASAPI" },
]

const hardwareViews = [
  {
    id: "landscape",
    label: "Landscape",
    src: "/omamic-desk-landscape.webp",
    width: 1600,
    height: 1000,
    alt: "omamic studio desk: laptop running the PC audio monitor beside a phone running the wireless microphone",
    caption: "50/50 landscape desk-stand",
  },
  {
    id: "portrait",
    label: "Portrait",
    src: "/omamic-desk-portrait.webp",
    width: 1600,
    height: 1000,
    alt: "omamic studio desk in portrait framing: phone microphone paired to laptop monitor",
    caption: "60/40 portrait desk console",
  },
  {
    id: "dual",
    label: "Dual",
    src: "/omamic-dual-mode.webp",
    width: 1600,
    height: 900,
    alt: "omamic dual-mode desk: phone and laptop showing host and client audio routing together",
    caption: "Dark & light polarity · Omarchy themes",
  },
] as const

function InlineArrow() {
  return (
    <ArrowRight
      className="inline-block size-3 align-text-bottom"
      strokeWidth={1.75}
      aria-hidden="true"
    />
  )
}

function SegmentButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: string
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "segment-btn rounded-sm border px-2 py-1 text-[11px]",
        active
          ? "border-border-strong bg-foreground text-background"
          : "border-border bg-surface text-muted-foreground",
      )}
    >
      {children}
    </button>
  )
}

function AudioPipelineInspector() {
  const [view, setView] = useState<"hardware" | "audio" | "security">("hardware")
  const [hardwareView, setHardwareView] = useState<"landscape" | "portrait" | "dual">("landscape")
  const [stageIndex, setStageIndex] = useState<number>(4)
  const activeStage = pipelineStages[stageIndex]
  const activeRender = hardwareViews.find((item) => item.id === hardwareView) ?? hardwareViews[0]

  return (
    <div className="flex h-full flex-col justify-between rounded-sm border border-border bg-background p-4 font-mono text-xs">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
          <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.08em] text-foreground uppercase">
            <span className="signal-dot" aria-hidden="true" />
            {view === "hardware"
              ? "HARDWARE CONSOLE"
              : view === "audio"
                ? "AUDIO PIPELINE"
                : "ZERO-TRUST AUTH"}
          </span>
          <div role="group" aria-label="Audio pipeline view" className="flex items-center gap-1">
            <SegmentButton active={view === "hardware"} onClick={() => setView("hardware")}>
              Hardware
            </SegmentButton>
            <SegmentButton active={view === "audio"} onClick={() => setView("audio")}>
              Signal Path
            </SegmentButton>
            <SegmentButton active={view === "security"} onClick={() => setView("security")}>
              mTLS + SAS
            </SegmentButton>
          </div>
        </div>

        {view === "hardware" ? (
          <div className="mt-3">
            <div className="overflow-hidden rounded-sm border border-border bg-background">
              <img
                key={activeRender.src}
                src={activeRender.src}
                alt={activeRender.alt}
                width={activeRender.width}
                height={activeRender.height}
                style={{ aspectRatio: "16 / 10" }}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
              <span className="text-[11px] text-muted-foreground">{activeRender.caption}</span>
              <div role="group" aria-label="Studio render view" className="flex items-center gap-1">
                {hardwareViews.map((item) => (
                  <SegmentButton
                    key={item.id}
                    active={hardwareView === item.id}
                    onClick={() => setHardwareView(item.id)}
                  >
                    {item.label}
                  </SegmentButton>
                ))}
              </div>
            </div>
          </div>
        ) : view === "audio" ? (
          <div className="mt-3">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {pipelineStages.map((stage, index) => (
                <button
                  key={stage.name}
                  type="button"
                  aria-pressed={stageIndex === index}
                  onClick={() => setStageIndex(index)}
                  className={cn(
                    "segment-btn rounded-sm border px-2.5 py-2 text-left text-[11px] leading-[1.35]",
                    stageIndex === index
                      ? "border-border-strong bg-surface-elevated text-foreground"
                      : "border-border bg-surface text-muted-foreground",
                  )}
                >
                  {stage.name}
                </button>
              ))}
            </div>
            <div className="mt-3 rounded-sm border border-border bg-surface px-3 py-2.5">
              <p className="text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
                {activeStage.name}
              </p>
              <p className="mt-1 text-[11px] text-chart-2">{activeStage.detail}</p>
            </div>
            <p className="mt-1.5 text-[11px] text-muted-foreground">
              48 kHz · 10 ms Opus frames · 32-slot jitter buffer
            </p>
          </div>
        ) : (
          <div className="mt-3 divide-y divide-border/60 rounded-sm border border-border bg-surface">
            <div className="flex flex-col gap-0.5 px-3 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
              <span className="text-[11px] text-chart-2">TLS 1.3 mTLS + TOFU</span>
              <span className="text-[11px] text-muted-foreground sm:text-right">
                rustls / ring certificate pinning
              </span>
            </div>
            <div className="flex flex-col gap-0.5 px-3 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
              <span className="text-[11px] text-chart-2">Commit-Reveal 6-digit SAS</span>
              <span className="text-[11px] text-muted-foreground sm:text-right">
                32-byte nonces · 65,536 SHA-256 rounds mod 1,000,000
              </span>
            </div>
            <div className="flex flex-col gap-0.5 px-3 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
              <span className="text-[11px] text-chart-2">At-Rest Key Sealing</span>
              <span className="text-[11px] text-muted-foreground sm:text-right">
                Android Keystore AES-GCM · Windows DPAPI
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function SwapdockInspector() {
  const [view, setView] = useState<"cutover" | "broker">("cutover")
  const [slot, setSlot] = useState<"green" | "blue">("green")

  const active =
    slot === "green"
      ? { name: "green", port: "127.0.0.1:9001" }
      : { name: "blue", port: "127.0.0.1:9000" }
  const standby =
    slot === "green"
      ? { name: "blue", port: "127.0.0.1:9000" }
      : { name: "green", port: "127.0.0.1:9001" }

  return (
    <div className="mt-5 rounded-sm border border-border bg-background p-4 font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.08em] text-foreground uppercase">
          <span className="signal-dot" aria-hidden="true" />
          Deployment Engine
        </span>
        <div role="group" aria-label="Swapdock view" className="flex items-center gap-1">
          <SegmentButton active={view === "cutover"} onClick={() => setView("cutover")}>
            Blue / Green
          </SegmentButton>
          <SegmentButton active={view === "broker"} onClick={() => setView("broker")}>
            Broker Boundary
          </SegmentButton>
        </div>
      </div>

      {view === "cutover" ? (
        <div className="mt-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
              nginx front
            </span>
            <button
              type="button"
              onClick={() => setSlot(slot === "green" ? "blue" : "green")}
              className="btn-secondary rounded-sm px-2.5 py-1.5 text-[11px]"
            >
              Swap slot
              <ArrowRight
                className="action-hint size-3 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-sm border border-border-strong bg-surface-elevated px-3 py-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] tracking-[0.08em] text-foreground uppercase">
                  {active.name} · active
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-chart-2">
                  <span className="signal-dot" aria-hidden="true" />
                  healthy
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-chart-2">{active.port}</p>
            </div>
            <div className="rounded-sm border border-border bg-surface px-3 py-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
                  {standby.name} · standby
                </span>
                <span className="text-[11px] text-muted-foreground">rollback ready</span>
              </div>
              <p className="mt-1.5 text-[11px] text-muted-foreground">{standby.port}</p>
            </div>
          </div>
          <p className="mt-3 text-[11px] leading-[1.35] text-muted-foreground">
            start free port <InlineArrow /> health gate <InlineArrow /> flip nginx <InlineArrow />{" "}
            drain keepalive <InlineArrow /> stop old
          </p>
          <p className="mt-1.5 text-[11px] leading-[1.35] text-chart-2">
            TOML: temp -&gt; fsync -&gt; rename -&gt; dir fsync · crash journal
          </p>
        </div>
      ) : (
        <div className="mt-3">
          <div className="rounded-sm border border-border bg-surface px-3 py-2.5">
            <p className="text-[11px] tracking-[0.08em] text-foreground uppercase">Non-root API</p>
            <p className="mt-1 text-[11px] text-chart-2">token &gt;=16 · HttpOnly · X-CSRF-Token</p>
          </div>
          <p className="py-2 text-center text-[11px] text-muted-foreground">
            <InlineArrow /> Unix socket <InlineArrow />
          </p>
          <div className="rounded-sm border border-border bg-surface px-3 py-2.5">
            <p className="text-[11px] tracking-[0.08em] text-foreground uppercase">Root Broker</p>
            <p className="mt-1 text-[11px] leading-[1.35] text-chart-2">
              argv-only docker + tar/rsync/sqlite3/restic/borg · no shell · O_NOFOLLOW | O_CLOEXEC
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

const caddyRoutes = [
  { match: "*.git · info/refs · upload-pack", target: "Forgejo", note: "smart-HTTP" },
  { match: "/v2/* · /api/actions/*", target: "Forgejo", note: "OCI / CI" },
  { match: "/* (SSR + satori OG)", target: "Bun / Nitro", note: "45s dedup" },
  { match: "/admin/*", target: "CF Access", note: "fail-closed JWKS" },
]

export function ShippedSystems() {
  return (
    <section id="systems" className="border-t border-border pt-8 pb-12 sm:pt-10 sm:pb-14">
      <Reveal>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
            01 / Shipped Systems &amp; Open Source
          </h2>
          <a
            href={profile.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-action-link font-mono text-[13px]"
          >
            <span className="link-label">Browse git.m4marvin.com</span>
            <ArrowUpRight
              className="ext-hint size-3 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
        </div>
      </Reveal>

      <Reveal className="surface-card mt-5 rounded-sm p-5 sm:p-7">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <div className="flex flex-col justify-between md:col-span-5">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-medium tracking-[-0.02em] text-foreground">omamic</h3>
                <a
                  href={omamic.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-action-link font-mono text-[13px]"
                >
                  <span className="link-label">omamic.m4marvin.com</span>
                  <ArrowUpRight
                    className="ext-hint size-3 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              </div>
              <p className="mt-1 font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
                Rust · Android · QUIC
              </p>
              <p className="mt-4 text-[0.98rem] leading-[1.35] text-chart-2">
                Rust + Android wireless microphone and PC audio monitor over QUIC unreliable
                datagrams (quinn 0.11). Five Rust crates bridged through UniFFI 0.32.2 and Oboe 1.11
                C++ (FullDuplexStream), running Blackman-Harris sinc ASRC (rubato), DeepFilterNet3
                (tract-onnx), and RNNoise straight into PipeWire or WASAPI.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-border pt-4 font-mono tabular-nums">
              <div>
                <p className="text-[1.05rem] font-medium tracking-[-0.02em] text-foreground">
                  4.8 ms
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">wire latency</p>
              </div>
              <div>
                <p className="text-[1.05rem] font-medium tracking-[-0.02em] text-foreground">
                  510 + 142
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">Rust + Android tests</p>
              </div>
              <div>
                <p className="text-[1.05rem] font-medium tracking-[-0.02em] text-foreground">
                  48 kHz
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">Opus / 10 ms</p>
              </div>
            </div>
          </div>
          <div className="md:col-span-7">
            <AudioPipelineInspector />
          </div>
        </div>
      </Reveal>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12">
        <Reveal className="surface-card flex flex-col justify-between rounded-sm p-5 sm:p-6 md:col-span-7">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-medium tracking-[-0.02em] text-foreground">swapdock</h3>
              <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-[13px]">
                <a
                  href={swapdock.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-action-link"
                >
                  <span className="link-label">swapdock.m4marvin.com</span>
                  <ArrowUpRight
                    className="ext-hint size-3 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={swapdock.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-action-link"
                >
                  <span className="link-label">Source</span>
                  <ArrowUpRight
                    className="ext-hint size-3 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              </span>
            </div>
            <p className="mt-1 font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
              Rust · MIT · Actively deploys m4marvin.com
            </p>
            <p className="mt-4 text-[0.98rem] leading-[1.35] text-chart-2">
              Privilege-separated single-binary Rust blue/green deployment engine (axum, tokio,
              rustls, SQLite WAL/STRICT). One TOML file per app is the source of truth; nginx config
              is derived, verified with nginx -t, and rolled back automatically on failure.
            </p>
            <SwapdockInspector />
          </div>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-4 font-mono text-xs tabular-nums">
            <span>
              <span className="text-foreground">509</span>{" "}
              <span className="text-muted-foreground">Rust tests</span>
            </span>
            <span>
              <span className="text-foreground">Zero-downtime</span>{" "}
              <span className="text-muted-foreground">port swaps</span>
            </span>
            <span>
              <span className="text-foreground">--dry-run</span>{" "}
              <span className="text-muted-foreground">every mutation</span>
            </span>
          </p>
        </Reveal>

        <Reveal className="surface-card flex flex-col justify-between rounded-sm p-5 sm:p-6 md:col-span-5">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-medium tracking-[-0.02em] text-foreground">
                forge-front
              </h3>
              <a
                href={forgeFront.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-action-link font-mono text-[13px]"
              >
                <span className="link-label">git.m4marvin.com</span>
                <ArrowUpRight
                  className="ext-hint size-3 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </div>
            <p className="mt-1 font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
              TanStack Start · Bun · Caddy
            </p>
            <p className="mt-4 text-[0.98rem] leading-[1.35] text-chart-2">
              Custom Git forge frontend over self-hosted Forgejo. Caddy splits smart-HTTP Git and
              OCI endpoints directly to Forgejo while SSR pages run through a 45 s inflight-dedup
              cache with satori/resvg OG cards.
            </p>
            <div className="mt-5 overflow-hidden rounded-sm border border-border bg-background font-mono text-[11px]">
              <div className="flex items-baseline justify-between gap-3 border-b border-border bg-surface px-3 py-2 text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
                <span>Path / Match</span>
                <span>Target</span>
              </div>
              <div className="divide-y divide-border/60">
                {caddyRoutes.map((route) => (
                  <div
                    key={route.match}
                    className="flex items-baseline justify-between gap-3 px-3 py-2"
                  >
                    <span className="min-w-0 text-chart-2">{route.match}</span>
                    <span className="shrink-0 text-right">
                      <span className="text-foreground">{route.target}</span>{" "}
                      <span className="text-muted-foreground">({route.note})</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-4 font-mono text-xs tabular-nums">
            <span>
              <span className="text-foreground">1,257</span>{" "}
              <span className="text-muted-foreground">commits / yr</span>
            </span>
            <span>
              <span className="text-foreground">45 s</span>{" "}
              <span className="text-muted-foreground">SSR cache TTL</span>
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
