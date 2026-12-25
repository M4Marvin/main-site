export interface Education {
  degree: string
  school: string
  year: string
  gpa: string
}

export interface Profile {
  name: string
  title: string
  tagline: string
  status: string
  experience: string
  email: string
  github: string
  codeUrl: string
  linkedin: string
  xUrl: string
  website: string
  resumeUrl: string
  resumeIndiaUrl: string
  paperUrl: string
  paperRepoUrl: string
  paperDoi: string
  education: Education[]
}

export interface Contribution {
  label: string
  text: string
}

export interface Stat {
  value: string
  label: string
}

export interface ShippedSystem {
  slug: string
  name: string
  summary: string
  url?: string
  repo?: string
  highlights: string[]
  tech: string[]
  stats: Stat[]
}

export interface Project {
  slug: string
  title: string
  summary: string
  role: string
  org: string
  period: string
  location: string
  story: string[]
  contributions: Contribution[]
  tech: string[]
  // Optional on purpose. A card with no defensible number should render no stat
  // row rather than carry an invented one (archive §13: real proof, no filler).
  stats?: Stat[]
  reflection?: string
  link?: string
  image?: string
  featured: boolean
}

export const profile: Profile = {
  name: "Marvin V Prakash",
  title: "Senior Software Engineer",
  tagline:
    "I build low-latency audio, deployment, trading, and market-data systems in Rust, TypeScript, and Python. Currently leading client data and AI pipeline delivery at Morphotech Data.",
  status: "Senior Software Engineer at Morphotech Data",
  experience: "3+ years · Apr 2023 – present",
  email: "marvinprakash@gmail.com",
  github: "https://github.com/M4Marvin",
  codeUrl: "https://git.m4marvin.com",
  linkedin: "https://www.linkedin.com/in/marvin-v-prakash/",
  xUrl: "https://x.com/PrakashMarvin",
  website: "https://m4marvin.com",
  resumeUrl: "https://resume.m4marvin.com",
  resumeIndiaUrl: "https://resume.m4marvin.com/india",
  paperUrl: "https://pubs.acs.org/doi/10.1021/acs.jpcb.4c07090",
  paperRepoUrl: "https://github.com/M4Marvin/Hydration_Free_Energies_Prediction",
  paperDoi: "10.1021/acs.jpcb.4c07090",
  education: [
    {
      degree: "B.Tech + M.S. Dual Degree — Computer Science & Engineering + Computational Biology",
      school: "Jawaharlal Nehru University",
      year: "2018–2023",
      gpa: "7.67/9.0",
    },
  ],
}

export const shippedSystems: ShippedSystem[] = [
  {
    slug: "omamic",
    name: "omamic",
    summary:
      "Rust + Android wireless microphone and PC audio monitor over QUIC datagrams. End-to-end latency is 4.8 ms with Opus at 48 kHz / 10 ms, DeepFilterNet3 + RNNoise denoising, and a Blackman-Harris sinc ASRC via rubato with a PI clock-skew loop over PipeWire and WASAPI.",
    url: "https://omamic.m4marvin.com",
    highlights: [
      "TLS 1.3 mTLS/TOFU pairing with a 6-digit commit-reveal SAS over 65,536 SHA-256 rounds.",
      "Android Keystore AES-GCM and Windows DPAPI for key storage.",
      "5 Rust crates, UniFFI 0.32.2, Oboe 1.11 C++, and Jetpack Compose.",
    ],
    tech: [
      "Rust",
      "QUIC",
      "Opus",
      "UniFFI",
      "Kotlin",
      "Jetpack Compose",
      "Oboe",
      "PipeWire",
      "WASAPI",
    ],
    stats: [
      { value: "4.8 ms", label: "End-to-end latency" },
      { value: "48 kHz", label: "Opus · 10 ms frames" },
      { value: "TLS 1.3 mTLS", label: "6-digit SAS pairing" },
    ],
  },
  {
    slug: "swapdock",
    name: "swapdock",
    summary:
      "Privilege-separated Rust zero-downtime blue/green deployment engine. Deploy manifests and the crash journal use atomic TOML writes (temp -> fsync -> rename -> dir fsync), while runtime state uses SQLite WAL/STRICT. nginx config is derived, validated with nginx -t, reloaded, and rolled back on failure.",
    url: "https://swapdock.m4marvin.com",
    repo: "https://git.m4marvin.com/m4marvin/swapdock",
    highlights: [
      "Non-root API (token >= 16 chars, HttpOnly cookie, CSRF) talks to a root Unix-socket broker that accepts argv-only docker subcommands.",
      "O_NOFOLLOW | O_CLOEXEC mutation locks; runtime state in SQLite WAL/STRICT.",
      "MIT license; actively deploying m4marvin.com.",
    ],
    tech: ["Rust", "nginx", "Docker", "SQLite", "Unix sockets"],
    stats: [
      { value: "0 downtime", label: "Port-swap deploys" },
      { value: "argv-only", label: "No shell execution" },
      { value: "--dry-run", label: "Every mutation" },
    ],
  },
  {
    slug: "forge-front",
    name: "forge-front",
    summary:
      "Custom TanStack Start + Nitro on Bun + Caddy Git forge frontend over self-hosted Forgejo. Caddy splits Git smart-HTTP (*.git, info/refs, git-upload-pack, git-receive-pack), /api/actions/*, and OCI /v2/* directly to Forgejo.",
    url: "https://git.m4marvin.com",
    highlights: [
      "Public SSR uses a 45 s TTL inflight-dedup cache and satori/resvg OG cards.",
      "/admin sits behind fail-closed Cloudflare Access JWKS JWT verification.",
    ],
    tech: ["TanStack Start", "Nitro", "Bun", "Caddy", "Forgejo", "TypeScript", "Cloudflare Access"],
    stats: [
      { value: "45 s", label: "Inflight-dedup SSR" },
      { value: "Fail-closed", label: "CF Access JWKS" },
    ],
  },
]

export const projects: Project[] = [
  {
    slug: "morphotech-data",
    title: "Morphotech Data — Client Data & AI Pipelines",
    summary:
      "Leads a small team delivering two B2B client engagements end to end. Rebuilds duplicated operational data into clean relational, vector, and search stores before wiring modified OpenCode servers, MCP tools, RAG workflows, and client web apps with OpenTelemetry.",
    role: "Senior Software Engineer",
    org: "Morphotech Data",
    period: "Apr 2026 – Present",
    location: "Remote",
    story: [],
    contributions: [
      {
        label: "Law-firm filing review",
        text: "Modified an OpenCode server with Code Mode and MCP servers, semantic Indian-law rule checking, visual defect checking with image correction, and RAG summaries over PostgreSQL/pgvector, Meilisearch, and MongoDB with Claude and GPT.",
      },
      {
        label: "Mechanical-services review",
        text: "Cut senior management review cycles from ~3 weeks to 2–4 days with LangChain, OpenTelemetry, Docker, AWS, TanStack Start, AI SDK, Bun, and Angular; also lowered IT ticket volumes and streamlined security ops.",
      },
      {
        label: "Team",
        text: "Leads a small team of mid-level and junior engineers delivering both engagements end to end, with OpenTelemetry observability across the shipped systems.",
      },
    ],
    tech: [
      "TypeScript",
      "Python",
      "PostgreSQL",
      "pgvector",
      "Meilisearch",
      "MongoDB",
      "Claude",
      "GPT",
      "OpenTelemetry",
      "LangChain",
      "Docker",
      "AWS",
      "TanStack Start",
      "AI SDK",
      "Bun",
      "Angular",
    ],
    stats: [
      { value: "1–2 days", label: "Defect check (from wks)" },
      { value: "~40%", label: "Less case time" },
      { value: "80–90%", label: "Faster review (~3w → 2–4d)" },
    ],
    featured: true,
  },
  {
    slug: "sirius-trading-platform",
    title: "Sirius — Algorithmic Trading Infrastructure",
    summary:
      "Second engineering hire at Sirius International Holding. Traders design the strategies; I built the core execution engine, signal ingestor, and live monitoring dashboard solo, and built the AWS VPC, certificates, and Cloudflare filtering with one coworker. 200 ms signal-to-trade across 50 Windows MT5 hosts on AWS, 5 brokers, 20–25 assets, 5,000+ average daily trades, and 106,185+ signals processed.",
    role: "Algorithmic Trading Infrastructure Engineer",
    org: "Sirius International Holding",
    period: "Apr 2025 – Feb 2026",
    location: "Abu Dhabi, UAE",
    story: [
      "The MetaTrader 5 Python API is clunky, old, and unreliable — no robust trading system can sit directly on it. I designed a custom mt5-client wrapper by hand: OOP design, full error handling, price and spread conditions. It became essential to the platform's reliability.",
      "The ingestor is the only host exposed to the internet — it authenticates, validates, and routes every signal, and accepts traffic only from Cloudflare IPs.",
      "The monitoring dashboard is still in daily use at the desk, with execution reports, signal-quality stats, strategy performance, and inter-strategy correlation.",
    ],
    contributions: [
      {
        label: "Trade execution engine",
        text: "Built the core execution engine with a custom mt5-client wrapper around the MetaTrader 5 Python API. It executes trader-designed strategies across 5 brokers and 20–25 assets (metals, crypto, energy, forex), with dynamic position sizing, risk controls, circuit breakers, and multi-channel alerting.",
      },
      {
        label: "Signal ingestion pipeline",
        text: "Built the custom message-queue-style ingestor solo: authenticates, validates, and routes TradingView and proprietary signals through a REST API, with idempotent routing, rate limiting, caching, correlation-ID tracing, dual logging to each system and Postgres, and layer-level risk controls and alerting.",
      },
      {
        label: "Monitoring dashboard",
        text: "Built the React + TanStack Start dashboard solo for live account monitoring, execution reports, signal-quality statistics, strategy performance, and inter-strategy correlation.",
      },
      {
        label: "Infrastructure",
        text: "Built the AWS VPC, certificates, and Cloudflare filtering with one coworker. 200 ms signal-to-trade across 50 Windows MT5 hosts, 5,000+ average daily trades, 106,185+ signals processed, 4 months zero downtime, holding periods of hours to 5 days Mon–Fri.",
      },
      {
        label: "Team",
        text: "Onboarded 6 engineers over the tenure (3 trained personally) and set production engineering standards.",
      },
    ],
    tech: [
      "Python",
      "FastAPI",
      "MetaTrader 5",
      "React",
      "TanStack Start",
      "TanStack Query",
      "Tailwind",
      "PostgreSQL",
      "Polars",
      "Parquet",
      "AWS",
      "Cloudflare",
    ],
    stats: [
      { value: "200 ms", label: "Signal-to-trade" },
      { value: "5,000+", label: "Avg daily trades" },
      { value: "106,185+", label: "Signals processed" },
    ],
    reflection:
      "Zero downtime over four months. 50 Windows MT5 hosts on AWS, 5 brokers, 20–25 assets.",
    featured: true,
  },
  {
    slug: "acbr-drug-discovery",
    title: "ACBR — Drug Discovery ML Serving Platform",
    summary:
      "Sole engineer for the ML serving and web platform at ACBR, University of Delhi. Deployed and served the lab's trained models for early-stage drug discovery against cancer and virus targets, alongside virtual screening, Tanimoto similarity, and RDKit QED drug-likeness.",
    role: "Sole Engineer — ML & Web Platform (Fixed-Term Contract)",
    org: "ACBR, University of Delhi",
    period: "Sep 2024 – Mar 2025",
    location: "New Delhi, India",
    story: [
      "Models were built by the lab; my role was optimization, MLOps for deploying and serving trained models, and the website.",
      "Compiled the Next.js, React, and FastAPI stack directly for a legacy CentOS server with no Docker support.",
    ],
    contributions: [
      {
        label: "Frontend",
        text: "Designed and developed the Next.js + React + Tailwind website for the lab's web server.",
      },
      {
        label: "Backend",
        text: "Built FastAPI services to deploy and serve the lab's trained models for early-stage drug discovery against cancer and virus targets.",
      },
      {
        label: "Integration",
        text: "Integrated virtual screening, Tanimoto similarity, and RDKit QED drug-likeness analysis into the web platform.",
      },
    ],
    tech: ["Next.js", "React", "FastAPI", "RDKit", "Apache", "CentOS"],
    stats: [
      { value: "Thousands", label: "Peak users (server logs)" },
      { value: "No Docker", label: "Compiled for legacy CentOS" },
    ],
    featured: true,
  },
  {
    slug: "mfinancialcharts",
    title: "mFinancialCharts — Browser Orderflow Engine",
    summary:
      "Solo-built market-analysis platform used by ~5 internal traders. Daily automated ETL downloads historical Binance spot (~1,100) and futures (~900) instrument archives from Binance's public S3 bucket, plus live REST endpoints where applicable (including Bybit trades), with SHA checksum verification into a ~4 TB LZ4-compressed in-house Parquet data lake. The multi-canvas HTML5 Canvas engine renders per-trade footprint charts, imbalance zones, and indicators-on-indicators down to 1-second timeframes at p99 60 fps on Firefox and Chrome.",
    role: "Founding Engineer",
    org: "mFinancialCharts",
    period: "Aug 2023 – Sep 2024",
    location: "New Delhi, India",
    story: [
      "Solo founding engineer for an internal market-analysis tool used by ~5 traders, designed for granular crypto data processing and visualization.",
      "Built the backend, frontend, custom charting engine, data pipeline, and deployment end to end; the tool supports 1-second timeframes, candles, indicators, indicators-on-indicators, and fully custom footprint charts.",
    ],
    contributions: [
      {
        label: "Backend",
        text: "Daily automated ETL downloads historical Binance spot (~1,100) and futures (~900) instrument archives from Binance's public S3 bucket, plus live REST endpoints where applicable (including Bybit trades), with SHA checksum verification into a ~4 TB LZ4-compressed in-house Parquet data lake read with Polars via Python. Bitcoin averages 2M trades/day (30M peaks; single file ~10M trades).",
      },
      {
        label: "API",
        text: "FastAPI data delivery with bulk candle requests and smaller footprint-data chunks for responsive infinite loading.",
      },
      {
        label: "Frontend",
        text: "React + TypeScript charting engine built with multiple HTML5 canvases for chart, axes, and hover layers, with Zustand state management and virtualization.",
      },
      {
        label: "Footprint chart",
        text: "Fully custom footprint charts show per-price-level volume, trade counts, buy/sell delta, imbalance zones, lopsided formats, and variance, alongside candles and indicators-on-indicators.",
      },
      {
        label: "Performance",
        text: "Multi-canvas rendering, virtualization, and dynamic multi-pane/multi-axis layouts achieved p99 60 fps on Firefox and Chrome with thousands of objects on screen.",
      },
    ],
    tech: ["React", "TypeScript", "HTML5 Canvas", "Polars", "FastAPI", "Parquet"],
    stats: [
      { value: "60 fps", label: "p99 Firefox & Chrome" },
      { value: "~4 TB", label: "LZ4 Parquet (~2k pairs)" },
      { value: "2M/day", label: "Avg BTC trades (30M peak)" },
    ],
    reflection:
      "Built the data pipeline and charting engine around the hardest case—Bitcoin's high-volume trade stream—so the same system could serve every supported instrument and timeframe.",
    link: "https://charts.m4marvin.com",
    featured: true,
  },
]
