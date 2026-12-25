import { Link } from "@tanstack/react-router"
import type { ReactNode } from "react"
import { projects } from "@/lib/portfolio-data"
import type { Project, Stat } from "@/lib/portfolio-data"
import { Reveal } from "@/components/ui/reveal"
import { RebuildFlow } from "@/components/sections/signal-flow"

type Action = { label: string; to: string }

function caseStudyTarget(project: Project): string {
  if (project.slug === "morphotech-data") return "/work/morphotech"
  if (project.slug === "sirius-trading-platform") return "/work/sirius"
  if (project.slug === "acbr-drug-discovery") return "/work/acbr"
  return "/work/charts"
}

function Title({ project }: { project: Project }) {
  const to = caseStudyTarget(project)
  const className =
    "text-[1.15rem] font-medium tracking-[-0.02em] text-foreground underline decoration-chart-4 underline-offset-[0.18em] transition-[text-decoration-color] duration-200 ease-out hover:decoration-current sm:text-xl"

  return (
    <Link to={to} className={className}>
      {project.title}
    </Link>
  )
}

function ActionLink({ action }: { action: Action }) {
  return (
    <Link to={action.to} className="text-link font-mono text-[13px]">
      {action.label} <span className="action-hint">→</span>
    </Link>
  )
}

function Stats({ stats }: { stats: Stat[] }) {
  return (
    <dl
      className={`mt-5 grid gap-4 border-t border-border/80 pt-4 ${
        stats.length === 2 ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-3"
      }`}
    >
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse">
          <dt className="mt-1 text-[11px] text-muted-foreground">{stat.label}</dt>
          <dd className="font-mono text-base sm:text-lg leading-tight tabular-nums tracking-tight text-foreground whitespace-nowrap">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function Caption({ children }: { children: ReactNode }) {
  return (
    <figcaption className="mt-2 font-mono text-xs text-muted-foreground">{children}</figcaption>
  )
}

function ProjectFigure({ project }: { project: Project }) {
  if (project.slug === "morphotech-data") {
    return (
      <figure className="md:col-span-7">
        <div className="surface-card rounded-sm p-4 sm:p-5">
          <RebuildFlow compact />
        </div>
        <Caption>
          Two-stage schema rebuild and agent delivery across two NDA client engagements.
        </Caption>
      </figure>
    )
  }

  if (project.slug === "sirius-trading-platform") {
    return (
      <figure className="md:col-span-7">
        <img
          src="/sirius-card.webp"
          alt="Sirius pipeline: signals, ingestor, Windows MT5 hosts, and the desk dashboard"
          width={1080}
          height={608}
          decoding="async"
          className="h-auto w-full border border-border bg-surface"
        />
        <Caption>
          Signals → ingestor (auth · validate · route) → 50 Windows MT5 hosts → desk dashboard.
        </Caption>
      </figure>
    )
  }

  if (project.slug === "acbr-drug-discovery") {
    return (
      <figure className="md:col-span-7">
        <img
          src="/acbr-architecture.svg"
          alt="ACBR drug discovery architecture: Next.js, React, FastAPI, and RDKit"
          width={880}
          height={340}
          decoding="async"
          className="h-auto w-full border border-border bg-surface"
        />
        <Caption>
          Next.js, React, FastAPI, and RDKit compiled for legacy CentOS without Docker.
        </Caption>
      </figure>
    )
  }

  if (project.slug === "mfinancialcharts") {
    return (
      <figure className="md:col-span-7">
        <img
          src="https://files.m4marvin.com/media/charts_app/1.png"
          alt="Per-trade footprint chart with imbalance zones, Bollinger Bands, and ROC pane"
          width={1600}
          height={950}
          decoding="async"
          className="h-auto w-full border border-border bg-surface"
        />
        <Caption>
          Per-trade footprint chart with imbalance zones, Bollinger Bands, and ROC pane.
        </Caption>
      </figure>
    )
  }

  return null
}

function ProjectArticle({ project }: { project: Project }) {
  return (
    <article className="grid grid-cols-1 gap-7 py-10 sm:py-12 md:grid-cols-12 md:items-start md:gap-10">
      <div className="md:col-span-5">
        <p className="font-mono text-xs tabular-nums text-muted-foreground">
          {project.period} · {project.location}
        </p>
        <h3 className="mt-2">
          <Title project={project} />
        </h3>
        <p className="mt-1 font-mono text-xs text-muted-foreground">
          {project.role}
          <span aria-hidden="true"> · </span>
          {project.org}
        </p>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-chart-2">{project.summary}</p>

        {project.stats && project.stats.length > 0 && <Stats stats={project.stats} />}

        <p className="mt-4 font-mono text-[11px] text-muted-foreground">
          {project.tech.join(" · ")}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-5 font-mono text-[13px]">
          <ActionLink action={{ label: "Case study", to: caseStudyTarget(project) }} />
          {project.slug === "mfinancialcharts" && (
            <a
              href="https://charts.m4marvin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link font-mono text-[13px]"
            >
              Live demo <span className="ext-hint">↗</span>
            </a>
          )}
        </div>
      </div>

      <ProjectFigure project={project} />
    </article>
  )
}

export function Work() {
  const items = projects.filter((p) => p.featured)

  return (
    <section id="work" className="border-t border-border pt-10 pb-8 sm:pt-12 sm:pb-12">
      <Reveal>
        <h2 className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
          02 / Production Engineering
        </h2>
        <p className="mt-2 max-w-[36em] text-[0.95rem] leading-relaxed text-chart-2">
          Delivered client AI pipelines, algorithmic trading infrastructure, ML serving, and
          market-data systems.
        </p>
      </Reveal>
      <div className="mt-6 divide-y divide-border">
        {items.map((project, i) => (
          <Reveal key={project.slug} delay={i * 40}>
            <ProjectArticle project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
