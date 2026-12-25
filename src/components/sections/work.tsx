import { Link } from "@tanstack/react-router"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import type { ReactNode } from "react"
import { projects } from "@/lib/portfolio-data"
import type { Project, Stat } from "@/lib/portfolio-data"
import { Reveal } from "@/components/ui/reveal"
import { RebuildFlow } from "@/components/sections/signal-flow"
import { SiriusVisual } from "@/components/sections/sirius-visual"
import { ChartsVisual } from "@/components/sections/charts-visual"

type Action = { label: string; to: string }

function caseStudyTarget(project: Project): string | null {
  if (project.slug === "morphotech-data") return "/work/morphotech"
  if (project.slug === "sirius-trading-platform") return "/work/sirius"
  if (project.slug === "acbr-drug-discovery") return "/work/acbr"
  if (project.slug === "mfinancialcharts") return "/work/charts"
  return null
}

function Title({ project }: { project: Project }) {
  const to = caseStudyTarget(project)
  const baseClass = "text-[1.15rem] font-medium tracking-[-0.02em] text-foreground sm:text-xl"
  if (!to) return <span className={baseClass}>{project.title}</span>
  return (
    <Link
      to={to}
      className={`${baseClass} underline decoration-chart-4 underline-offset-[0.18em] transition-[text-decoration-color] duration-200 ease-out hover:decoration-current`}
    >
      {project.title}
    </Link>
  )
}

function ActionLink({ action }: { action: Action }) {
  return (
    <Link
      to={action.to}
      className="inline-action-link inline-flex items-center gap-1 font-mono text-[13px]"
    >
      <span className="text-link link-label">{action.label}</span>
      <ArrowRight
        className="action-hint size-3.5 shrink-0 text-muted-foreground"
        strokeWidth={1.75}
        aria-hidden="true"
      />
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
          <dt className="mt-1 font-mono text-[11px] leading-snug text-muted-foreground">
            {stat.label}
          </dt>
          <dd className="font-mono text-base leading-tight tracking-tight whitespace-nowrap text-foreground tabular-nums sm:text-lg">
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
          Four-stage schema rebuild and agent delivery across two NDA client engagements.
        </Caption>
      </figure>
    )
  }

  if (project.slug === "sirius-trading-platform") {
    return (
      <figure className="md:col-span-7">
        <SiriusVisual />
        <Caption>
          Interactive architecture: 50 Windows MT5 hosts across 5 brokers behind Cloudflare and the
          signal ingestor.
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
        <ChartsVisual />
        <Caption>
          Real 60 fps Chromium capture of the footprint engine — wheel-zooming, drag-flinging, and
          switching instruments.
        </Caption>
      </figure>
    )
  }

  return null
}

function ProjectArticle({ project }: { project: Project }) {
  const caseStudy = caseStudyTarget(project)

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

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.map((item) => (
            <li
              key={item}
              className="tech-chip rounded-sm border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] leading-snug text-muted-foreground"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap items-center gap-5 font-mono text-[13px]">
          {caseStudy && <ActionLink action={{ label: "Case study", to: caseStudy }} />}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-action-link inline-flex items-center gap-1 font-mono text-[13px]"
            >
              <span className="text-link link-label">Live demo</span>
              <ArrowUpRight
                className="ext-hint size-3.5 shrink-0 text-muted-foreground"
                strokeWidth={1.75}
                aria-hidden="true"
              />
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
