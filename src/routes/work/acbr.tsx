import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Typeset } from "@/components/ui/typeset"

export const Route = createFileRoute("/work/acbr")({
  component: AcbrPage,
})

function AcbrPage() {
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

        <h1>ACBR — Drug Discovery ML Serving Platform</h1>

        <p className="mt-2 !font-mono !text-xs !tracking-normal !text-muted-foreground">
          Sole Engineer — ML &amp; Web Platform (Fixed-Term Contract) · ACBR, University of Delhi ·
          New Delhi, India · Sep 2024 – Mar 2025
        </p>

        <p>
          ACBR (Ambedkar Center for Biomedical Research) at the University of Delhi is an
          Institution of Eminence. The research lab trained the bioactivity models; I handled
          optimization, MLOps deployment and serving, and designed the web platform researchers use
          for bioactivity prediction against cancer and virus targets, virtual screening, Tanimoto
          similarity, and RDKit QED drug-likeness. Traffic peaked at thousands of users in server
          logs.
        </p>

        <figure className="my-8">
          <img
            src="/acbr-architecture.svg"
            alt="ACBR ML serving architecture: Apache and Next.js static frontend paired with a FastAPI inference service and RDKit cheminformatics compiled directly for legacy CentOS without Docker"
            width={880}
            height={340}
            className="h-auto w-full border border-border bg-surface"
          />
          <figcaption>
            ACBR serving architecture: Apache and Next.js static frontend, FastAPI inference
            service, and RDKit cheminformatics compiled for legacy CentOS without Docker.
          </figcaption>
        </figure>

        <h2>What I built</h2>

        <ul>
          <li>
            Next.js + React + Tailwind + TanStack Query interface for the lab&apos;s web server.
          </li>
          <li>
            FastAPI model-serving backend to deploy and serve the lab&apos;s trained models for
            bioactivity prediction and virtual screening.
          </li>
          <li>
            RDKit QED drug-likeness and Tanimoto similarity integrated into the same platform.
          </li>
          <li>
            Compiled and packaged the entire stack onto a legacy CentOS host with no Docker support,
            then shipped it as a static export behind Apache.
          </li>
        </ul>

        <p>
          Live at{" "}
          <a
            href="https://bic.acbr.du.ac.in/ankalan.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-action-link"
          >
            <span className="link-label">bic.acbr.du.ac.in/ankalan.html</span>
            <ArrowUpRight
              className="ext-hint inline-block size-3.5 align-text-bottom"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
          .
        </p>
      </Typeset>
    </main>
  )
}
