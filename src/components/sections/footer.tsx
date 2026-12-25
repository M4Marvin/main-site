import { Link } from "@tanstack/react-router"
import { ArrowUpRight } from "lucide-react"
import { profile } from "@/lib/portfolio-data"

const workLinks = [
  { to: "/work/morphotech", label: "Morphotech Data" },
  { to: "/work/sirius", label: "Sirius" },
  { to: "/work/acbr", label: "ACBR" },
  { to: "/work/charts", label: "mFinancialCharts" },
] as const

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border pt-10 pb-14">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-12">
        <div className="sm:col-span-6">
          <p className="text-[0.95rem] text-foreground">Marvin V Prakash</p>
          <p className="mt-1 font-mono text-xs text-muted-foreground">Senior Software Engineer</p>
          <p className="mt-4">
            <a href={`mailto:${profile.email}`} className="text-link text-[0.98rem]">
              {profile.email}
            </a>
          </p>
          <nav
            aria-label="External"
            className="mt-6 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-xs"
          >
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-action-link"
            >
              <span className="link-label">Resume</span>
              <ArrowUpRight
                className="ext-hint size-3 shrink-0 opacity-75"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
            <a
              href={profile.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-action-link"
            >
              <span className="link-label">Code</span>
              <ArrowUpRight
                className="ext-hint size-3 shrink-0 opacity-75"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-action-link"
            >
              <span className="link-label">GitHub</span>
              <ArrowUpRight
                className="ext-hint size-3 shrink-0 opacity-75"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-action-link"
            >
              <span className="link-label">LinkedIn</span>
              <ArrowUpRight
                className="ext-hint size-3 shrink-0 opacity-75"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
            <a
              href={profile.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-action-link"
            >
              <span className="link-label">X</span>
              <ArrowUpRight
                className="ext-hint size-3 shrink-0 opacity-75"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
          </nav>
        </div>
        <div className="grid grid-cols-2 gap-6 font-mono text-xs sm:col-span-6 sm:grid-cols-2">
          <nav aria-label="Work">
            <p className="mb-3 tracking-[0.02em] text-muted-foreground uppercase">Work</p>
            <ul className="flex flex-col gap-2">
              {workLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="nav-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="More">
            <p className="mb-3 tracking-[0.02em] text-muted-foreground uppercase">More</p>
            <ul className="flex flex-col gap-2">
              <li>
                <Link to="/blog" className="nav-link">
                  Writing
                </Link>
              </li>
              <li>
                <Link to="/self-hosted-cloud" className="nav-link">
                  Self-hosted cloud
                </Link>
              </li>
              <li>
                <a
                  href="https://omamic.m4marvin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-action-link"
                >
                  <span className="link-label">omamic</span>
                  <ArrowUpRight
                    className="ext-hint size-3 shrink-0 opacity-75"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href="https://swapdock.m4marvin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-action-link"
                >
                  <span className="link-label">swapdock</span>
                  <ArrowUpRight
                    className="ext-hint size-3 shrink-0 opacity-75"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-6 font-mono text-xs text-muted-foreground">
        <span>© 2026 Marvin V Prakash</span>
        <a
          href="https://swapdock.m4marvin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-action-link"
        >
          <span className="link-label">Deployed via swapdock</span>
          <ArrowUpRight
            className="ext-hint size-3 shrink-0 opacity-75"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </a>
      </div>
    </footer>
  )
}
