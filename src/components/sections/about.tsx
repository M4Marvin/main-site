import { Link } from "@tanstack/react-router"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { profile } from "@/lib/portfolio-data"
import { Reveal } from "@/components/ui/reveal"

const PHOTO_URL =
  "https://wsrv.nl/?url=files.m4marvin.com%2Fmedia%2Fmarvin_no_bg.png&w=192&h=192&fit=cover&output=png"

const ROW_LABEL = "font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase"

export function About() {
  return (
    <section id="about" className="border-t border-border pt-10 pb-8 sm:pt-12 sm:pb-12">
      <Reveal>
        <h2 className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
          03 / Background & Research
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6 md:col-span-7">
            <img
              src={PHOTO_URL}
              alt={profile.name}
              width={192}
              height={192}
              decoding="async"
              className="size-20 shrink-0 rounded-sm border border-border bg-surface object-cover sm:size-24"
            />
            <p className="max-w-[36em] text-[0.98rem] leading-relaxed text-chart-2">
              Senior Software Engineer with 3+ years shipping production systems end to end across
              low-latency audio, deployment tooling, trading infrastructure, market-data platforms,
              and AI data pipelines. At Morphotech Data I lead a small team of mid-level and junior
              engineers delivering client schema rebuilds and agent workflows. Before that I built
              the execution engine, signal ingestor, and desk dashboard at Sirius International
              Holding, served drug-discovery models at ACBR (University of Delhi), and built
              mFinancialCharts solo.
            </p>
          </div>

          <div className="surface-card divide-y divide-border rounded-sm font-mono text-xs md:col-span-5">
            {profile.education.length > 0 && (
              <div className="p-4">
                <p className={ROW_LABEL}>EDUCATION</p>
                {profile.education.map((education) => (
                  <div key={`${education.degree}-${education.year}`} className="mt-1.5">
                    <p className="text-chart-2">{education.degree}</p>
                    <p className="mt-1 text-muted-foreground">
                      {education.school} · {education.year} · GPA {education.gpa}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="p-4">
              <p className={ROW_LABEL}>PUBLICATION</p>
              <p className="mt-1.5 text-chart-2 leading-relaxed">
                Equal-contribution co-author,{" "}
                <a
                  href={profile.paperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  J. Phys. Chem. B
                </a>{" "}
                (ACS, Jan 2025) — Physics-Based Machine Learning to Predict Hydration Free Energies
                (DOI: {profile.paperDoi}).
              </p>
              <a
                href={profile.paperRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-action-link mt-2"
              >
                <span className="link-label">Code</span>
                <ArrowUpRight
                  className="ext-hint size-3 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="p-4">
              <p className={ROW_LABEL}>PERSONAL CLOUD</p>
              <p className="mt-1.5 text-chart-2 leading-relaxed">
                Hetzner VPS + home compute box behind Cloudflare Tunnel and Tailscale, zero exposed
                app ports.
              </p>
              <Link to="/self-hosted-cloud" className="inline-action-link mt-2">
                <span className="link-label">Read architecture</span>
                <ArrowRight
                  className="action-hint size-3 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
