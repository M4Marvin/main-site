import { Link, useRouterState } from "@tanstack/react-router"
import { ArrowUpRight } from "lucide-react"
import { profile } from "@/lib/portfolio-data"

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const writing = pathname.startsWith("/blog")
  const work = pathname.startsWith("/work")

  return (
    <header className="site-header-bar sticky top-0 z-40 w-full">
      <div className="mx-auto flex max-w-[72rem] flex-col gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8 sm:py-3">
        <Link to="/" className="name-link flex items-baseline self-start">
          <span className="text-[0.95rem] font-medium tracking-[-0.02em] text-foreground">
            Marvin V Prakash
          </span>
          <span className="ml-2 hidden font-mono text-xs text-muted-foreground md:inline">
            / Senior Software Engineer
          </span>
        </Link>
        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10px] whitespace-nowrap sm:justify-end sm:gap-x-5 sm:text-[13px]"
        >
          <a href="/#systems" className="nav-link">
            Systems
          </a>
          <a href="/#work" className="nav-link" aria-current={work ? "location" : undefined}>
            Work
          </a>
          <Link to="/blog" className="nav-link" aria-current={writing ? "page" : undefined}>
            Writing
          </Link>
          <a
            href={profile.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link inline-flex items-center gap-0.5 sm:gap-1"
          >
            Code
            <ArrowUpRight
              className="ext-hint size-2.5 shrink-0 opacity-75 sm:size-3"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link inline-flex items-center gap-0.5 sm:gap-1"
          >
            GitHub
            <ArrowUpRight
              className="ext-hint size-2.5 shrink-0 opacity-75 sm:size-3"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link inline-flex items-center gap-0.5 sm:gap-1 font-medium text-foreground transition-[border-color,background-color] duration-150 sm:rounded-sm sm:border sm:border-border sm:bg-surface sm:px-2 sm:py-0.5 sm:hover:border-border-strong sm:hover:bg-surface-elevated"
            data-emphasis="true"
          >
            Resume
            <ArrowUpRight
              className="ext-hint size-2.5 shrink-0 opacity-75 sm:size-3"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
        </nav>
      </div>
    </header>
  )
}
