import { Link } from "@tanstack/react-router"
import { ArrowUpRight } from "lucide-react"
import { profile } from "@/lib/portfolio-data"
import { Reveal } from "@/components/ui/reveal"

const indexRows = [
  { label: "ROLE", value: "Morphotech Data · Senior SWE" },
  { label: "DEPLOY", value: "swapdock · blue/green · Hetzner VPS" },
  { label: "STACK", value: "Rust · TypeScript · Python · SQL" },
  { label: "EXPERIENCE", value: profile.experience },
]

export function Hero() {
  return (
    <section id="home" className="pt-7 pb-7 sm:pt-9 sm:pb-9">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end md:gap-8">
        <div className="md:col-span-7">
          <Reveal delay={40}>
            <p className="font-mono text-[12px] tracking-[0.08em] text-muted-foreground uppercase">
              {profile.title}
            </p>
            <h1 className="mt-2.5 text-[2.35rem] leading-[1.06] font-medium tracking-[-0.035em] text-foreground sm:text-[3.25rem]">
              {profile.name}
            </h1>
            <p className="mt-4 max-w-[38rem] text-[1.05rem] leading-relaxed tracking-[-0.015em] text-chart-2 sm:text-[1.15rem]">
              {profile.tagline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5 font-mono text-[13px]">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary rounded-sm px-3.5 py-2 font-medium"
              >
                Resume
                <ArrowUpRight
                  className="ext-hint size-3.5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
              <a
                href={profile.resumeIndiaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-action-link font-mono text-[13px]"
              >
                <span className="link-label">Resume (India)</span>
                <ArrowUpRight
                  className="ext-hint size-3.5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
              <a
                href={profile.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary rounded-sm px-3.5 py-2"
              >
                Code
                <ArrowUpRight
                  className="ext-hint size-3.5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary rounded-sm px-3.5 py-2"
              >
                GitHub
                <ArrowUpRight
                  className="ext-hint size-3.5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-action-link group ml-1 font-mono text-[13px]"
              >
                <span className="link-label">Email</span>
                <ArrowUpRight
                  className="ext-hint size-3.5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={90} className="md:col-span-5">
          <div className="surface-card rounded-sm p-4 font-mono text-xs sm:p-5">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.08em] text-foreground uppercase">
                <span className="signal-dot" aria-hidden="true" />
                System Index
              </span>
            </div>
            <dl className="divide-y divide-border/60">
              {indexRows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-0.5 py-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="shrink-0 text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
                    {row.label}
                  </dt>
                  <dd className="text-left text-[11px] text-chart-2 tabular-nums sm:text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3 text-[11px]">
              <span className="text-muted-foreground">Jump to</span>
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Link to="/" hash="systems" className="text-link">
                  01 Systems
                </Link>
                <span aria-hidden="true" className="text-muted-foreground">
                  ·
                </span>
                <Link to="/" hash="work" className="text-link">
                  02 Work
                </Link>
                <span aria-hidden="true" className="text-muted-foreground">
                  ·
                </span>
                <Link to="/" hash="about" className="text-link">
                  03 Background
                </Link>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
