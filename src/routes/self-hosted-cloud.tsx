import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Typeset } from "@/components/ui/typeset"
import { Diagram } from "@/components/ui/diagram"

export const Route = createFileRoute("/self-hosted-cloud")({
  component: SelfHostedCloudPage,
})

function SelfHostedCloudPage() {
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

        <h1>My Personal Cloud: Two Boxes, One Tunnel, Zero Public App Ports</h1>

        <p>
          Eleven services, one Hetzner Cloud CX32-class VPS, one Cloudflare tunnel, and a Tailscale
          tailnet. No third-party SaaS holding my data, zero exposed application ports. The only
          public service port is key-only SSH on port <code>3232</code> (no root login, fail2ban).
          Public services deploy with <code>swapdock</code> blue/green port swaps. This is how I run
          git, passwords, status, photos, and files for myself — a homelab, not a trading platform.
          Last updated: December 2026.
        </p>

        <h2>The Box</h2>

        <p>
          Everything public lives on a single Hetzner Cloud CX32-class VPS: 4 vCPU on Intel Xeon
          Skylake, 7.6 GB RAM, 76 GB disk, Ubuntu 24.04 LTS. Beast, a home desktop with an Intel
          Core Ultra 9 285H, 93 GB RAM, an Intel Arc Pro 130T iGPU, and an NVIDIA GeForce RTX 5060
          Ti, runs Arch Linux and handles private compute alongside the VPS.
        </p>

        <Diagram
          src="/infra-context.svg"
          alt="C4 System Context diagram: Marvin uses Cloudflare Edge to reach My Personal Cloud (Hetzner VPS), which connects to Beast over a Tailscale WireGuard mesh"
          caption="Figure 1. System context (C4 level 1): the public edge, the VPS, and the tailnet."
          width={880}
          height={500}
        />

        <h2>The Network Model</h2>

        <p>
          The mental model that made the rest of this design obvious is that the box sits on two
          separate networks of different trust: one public and untrusted, one private and trusted,
          wired together by nothing but routing rules.
        </p>

        <p>
          The <strong>public network</strong> is the path every external visitor takes. A request
          comes in from the open internet, hits Cloudflare&apos;s edge (where TLS termination, CDN
          caching, the WAF, and DDoS protection all happen), and is then handed off over an
          outbound-only tunnel to <code>cloudflared</code> running on the VPS. The tunnel terminates
          on a service bound to <code>127.0.0.1</code>. No application port is exposed to the public
          internet. The only open port is SSH on <code>3232</code>, key-only with root login
          disabled and fail2ban enabled; a port scan on the origin should find nothing else.
        </p>

        <p>
          The <strong>private network</strong> is a Tailscale tailnet. It is a mesh of WireGuard
          tunnels between the devices I own, with each device getting a stable 100.x.y.z address.
          The VPS, Beast (the desktop I introduce later), the MacBook, and my phone each get one;
          MagicDNS resolves the device names. The tailnet is how backups move, how I SSH into Beast
          from the MacBook, and how things that should never touch the public edge reach me.
        </p>

        <p>
          What goes on which network is a deliberate decision. Anything I want the world to use
          &mdash; Git, password vault, file server, charts, omamic, swapdock, this site &mdash; goes
          on the public tunnel. Anything I only want for myself &mdash; media servers, internal
          admin UIs, the Forgejo SSH endpoint, the database sockets &mdash; goes on the tailnet. The
          two networks are not symmetric. The public one is heavily filtered, the private one is
          trusted, and the box is the bridge between them.
        </p>

        <h2>Cloudflare Tunnels</h2>

        <p>
          The piece that makes the &ldquo;no public application ports&rdquo; design possible is{" "}
          <code>cloudflared</code>, a small daemon that runs on the origin and dials outward to
          Cloudflare. It is a persistent outbound connection; Cloudflare terminates public traffic
          and reverses it through the tunnel. From the firewall&apos;s perspective, the VPS never
          accepts an inbound connection for application traffic. From Cloudflare&apos;s perspective,
          the origin has no public IP that matters. The connection is TLS 1.3 encrypted, and the
          daemon maintains redundant long-lived connections to Cloudflare points of presence.
        </p>

        <p>
          I run <code>cloudflared</code> as a systemd service, not a container. The unit file at{" "}
          <code>/etc/systemd/system/cloudflared.service</code> starts the daemon with the config at{" "}
          <code>/etc/cloudflared/config.yml</code> and enables it on boot. There is a daily systemd
          timer, <code>cloudflared-update.timer</code>, that pulls the latest upstream binary. Two
          reasons for the systemd approach: the daemon needs to start before Docker is even up, and
          the tunnel credentials sit on the host filesystem where the unit file can read them
          without container-volume gymnastics.
        </p>

        <p>
          The ingress rules are short. The user-mode copy at <code>~/.cloudflared/config.yaml</code>{" "}
          maps public hostnames to their local services and ends with a catch-all that returns a
          404. The same tunnel UUID (<code>ffd206b8-...</code>) is referenced by both the root-owned
          and user-owned configs; the dashboard drives most changes, but I keep the user-mode copy
          editable so I can tweak routing without sudo. The full mapping: <code>m4marvin.com</code>{" "}
          reaches the portfolio, <code>git.m4marvin.com</code> reaches Forgejo,{" "}
          <code>charts.m4marvin.com</code> reaches the charts app, <code>omamic.m4marvin.com</code>{" "}
          reaches omamic, and <code>swapdock.m4marvin.com</code> reaches swapdock. The catch-all
          matters: any other hostname that resolves to the tunnel gets a 404, which is the only
          sensible answer for a host that should not be reaching into my infrastructure on a guess.
        </p>

        <h2>Tailscale</h2>

        <p>
          Tailscale is the private network. The reason I need it at all is that not everything
          should be on the public edge. Jellyfin, for one: I do not want my media server reachable
          from the open internet, full stop. The Forgejo container also exposes SSH over Git, and I
          do not want that endpoint on the public edge either. Internal admin UIs (Uptime
          Kuma&apos;s settings page, the Vaultwarden admin token endpoint) are the same shape
          &mdash; things that exist but should not be guessed.
        </p>

        <p>
          The tailnet is a mesh of WireGuard tunnels across four devices. Each device gets a stable
          100.x.y.z address, and MagicDNS resolves the device name (<code>hetzner-vps</code>,{" "}
          <code>beast</code>, <code>macbook</code>) to that address automatically. Subnet routing is
          not enabled: the VPS is not currently a subnet router for anything behind it. That is a
          future feature, not a vulnerability, because nothing on the tailnet advertises private
          subnets.
        </p>

        <Diagram
          src="/infra-tailnet.svg"
          alt="Tailscale tailnet topology: four devices (hetzner-vps, beast, macbook, phone) connected in a WireGuard mesh with their 100.x.y.z addresses"
          caption="Figure 2. Tailscale tailnet: four devices on a WireGuard mesh, MagicDNS resolves node names."
          width={880}
          height={460}
        />

        <p>
          The split between the two networks is a discipline. The public tunnel is for things the
          world uses. The tailnet is for things only I use. When a new service lands, the first
          question is which network it belongs on, and the answer is almost always the tailnet
          unless the service has a reason to be public.
        </p>

        <h2>The Service Stack</h2>

        <p>
          Everything public runs in Docker Compose, with <code>~/apps/docker-compose.yml</code> as
          the single source of truth. Each service binds to <code>127.0.0.1</code> on a unique high
          port, and the Cloudflare tunnel is the only thing that reaches those ports.
        </p>

        <Diagram
          src="/infra-container.svg"
          alt="C4 Container diagram: the Hetzner VPS runs each public service in its own container, all on 127.0.0.1, with UFW, fail2ban, AIDE, and unattended-upgrades as host-level security"
          caption="Figure 3. Container view (C4 level 2): public services, all on loopback."
          width={880}
          height={560}
        />

        <div
          className="not-prose my-6 overflow-x-auto"
          tabIndex={0}
          role="region"
          aria-label="Service stack table"
        >
          <table className="w-full text-left text-sm">
            <caption className="mb-2 text-left font-mono text-xs text-muted-foreground">
              Services by network exposure
            </caption>
            <thead>
              <tr className="border-b border-border">
                <th
                  scope="col"
                  className="py-2 pr-4 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground"
                >
                  Service
                </th>
                <th
                  scope="col"
                  className="py-2 pr-4 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground"
                >
                  Exposure
                </th>
                <th
                  scope="col"
                  className="py-2 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground"
                >
                  Role
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="py-2 pr-4 align-top font-medium">
                  Forgejo + <code>forge-front</code>
                </td>
                <td className="py-2 pr-4 align-top font-mono text-xs text-muted-foreground">
                  Cloudflare tunnel
                </td>
                <td className="py-2 align-top">
                  Git hosting and web UI; Actions runner on Beast over the tailnet.
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4 align-top font-medium">Vaultwarden</td>
                <td className="py-2 pr-4 align-top font-mono text-xs text-muted-foreground">
                  Cloudflare tunnel
                </td>
                <td className="py-2 align-top">Password vault; signups disabled, 2FA enforced.</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 align-top font-medium">Uptime Kuma</td>
                <td className="py-2 pr-4 align-top font-mono text-xs text-muted-foreground">
                  Cloudflare tunnel
                </td>
                <td className="py-2 align-top">
                  Heartbeat dashboard for public and internal services.
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4 align-top font-medium">Copyparty</td>
                <td className="py-2 pr-4 align-top font-mono text-xs text-muted-foreground">
                  Cloudflare tunnel
                </td>
                <td className="py-2 align-top">
                  File server; auth-gated root, public media and resume paths.
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4 align-top font-medium">
                  Portfolio (<code>m4marvin.com</code>)
                </td>
                <td className="py-2 pr-4 align-top font-mono text-xs text-muted-foreground">
                  Cloudflare tunnel
                </td>
                <td className="py-2 align-top">
                  This site, built with TanStack Router and Vite, served by nginx.
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4 align-top font-medium">
                  Charts (<code>charts.m4marvin.com</code>)
                </td>
                <td className="py-2 pr-4 align-top font-mono text-xs text-muted-foreground">
                  Cloudflare tunnel
                </td>
                <td className="py-2 align-top">
                  mFinancialCharts instance on FastAPI + Parquet data lake.
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4 align-top font-medium">
                  omamic (<code>omamic.m4marvin.com</code>)
                </td>
                <td className="py-2 pr-4 align-top font-mono text-xs text-muted-foreground">
                  Cloudflare tunnel
                </td>
                <td className="py-2 align-top">
                  Low-latency wireless microphone and PC audio monitor over QUIC.
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4 align-top font-medium">Beszel</td>
                <td className="py-2 pr-4 align-top font-mono text-xs text-muted-foreground">
                  Tailnet only
                </td>
                <td className="py-2 align-top">Metrics hub backed by SQLite.</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 align-top font-medium">
                  <code>swapdock</code>
                </td>
                <td className="py-2 pr-4 align-top font-mono text-xs text-muted-foreground">
                  Tailnet admin · public site
                </td>
                <td className="py-2 align-top">
                  Blue/green port swaps for <code>m4marvin.com</code> and the public stack.
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4 align-top font-medium">Immich</td>
                <td className="py-2 pr-4 align-top font-mono text-xs text-muted-foreground">
                  Tailnet only · Beast
                </td>
                <td className="py-2 align-top">
                  Photo library; OpenVINO ML on the Intel Arc Pro GPU.
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4 align-top font-medium">Jellyfin</td>
                <td className="py-2 pr-4 align-top font-mono text-xs text-muted-foreground">
                  Tailnet only · Beast
                </td>
                <td className="py-2 align-top">Media server kept off the public edge.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Beast runs the heavier private workloads: Immich with OpenVINO ML on the Arc GPU,
          Jellyfin, and the Forgejo Actions runner. Everything there is reachable only over the
          tailnet; the VPS keeps the public stack and the tunnel. The rule is simple: anything that
          wants more than network and disk, or that has no business being public, lives on Beast.
        </p>

        <h2>Security Model</h2>

        <p>
          The security model is defense in depth, with the layers stacked so that any single failure
          is bounded. At the network layer, every service is bound to <code>127.0.0.1</code> on a
          unique high port. Even if UFW disappeared entirely, the only way to reach those ports
          would be from inside the host. UFW does not disappear, of course: it is enabled with the
          default-deny inbound policy, and Cloudflare absorbs everything at the L3 and L4 layer
          before it even reaches the host. A port scan on the origin finds only the key-only SSH
          port on <code>3232</code>; the rest is loopback.
        </p>

        <p>
          At the SSH layer, the daemon accepts only key-based authentication and root login is
          disabled. <code>fail2ban</code> watches the auth log and bans any IP that fails too many
          times in a row. The default jail is on, which is enough for a single-user box. The
          combination &mdash; key-only auth, no root login, and a bouncer &mdash; is aggressively
          effective at making automated SSH attacks a non-event.
        </p>

        <p>
          At the package layer, <code>unattended-upgrades</code> is enabled with{" "}
          <code>APT::Periodic::Unattended-Upgrade &quot;1&quot;</code>, which means security updates
          from Ubuntu apply themselves on a schedule without me doing anything. I check in
          periodically to see what got applied, but the system does not wait for me. At the
          integrity layer, AIDE runs daily via <code>dailyaidecheck.timer</code> and walks the
          entire filesystem against a baseline, taking about an hour of CPU per run.{" "}
          <code>chkrootkit</code> runs daily on its own timer. Neither tool pages me, which is a
          known gap &mdash; the alerts are in the logs, but I have not yet wired them to anything
          that would push a notification.
        </p>

        <p>
          The piece I am most proud of is the asymmetry. Even a worst-case L7 RCE in one of the
          public services is unreachable except via the Cloudflare tunnel, and the tunnel only knows
          about the subdomains I configured. An attacker would have to compromise Cloudflare&apos;s
          edge (or my Cloudflare account) to route new traffic at the origin, and the services
          themselves are bound to loopback, so a port-forward from inside a container still has to
          go through the tunnel. The blast radius of any single bug is small.
        </p>

        <h2>Backups, Beast, and the Cost of Owning It</h2>

        <p>
          There are two boxes, not one. The VPS is the boring, public one. Beast is the fun one.
          Beast is an Intel Core Ultra 9 285H desktop with 93 GB of RAM, an Intel Arc Pro 130T iGPU,
          and an NVIDIA GeForce RTX 5060 Ti, running Arch on my desk at home. It hosts the things
          that need real compute: Immich with OpenVINO ML on the Arc GPU, the Forgejo Actions
          runner, and Jellyfin on the tailnet. The two boxes do not see each other on the public
          internet; they see each other on the tailnet by their MagicDNS names.
        </p>

        <p>
          Backups run nightly via <code>backup-vps.sh</code> from Beast, not the VPS. The job is
          scheduled on Beast and pulls from the VPS over the Tailscale tailnet, which means the
          backup traffic is encrypted and never touches the public edge. The VPS does not need to
          know backups are happening. The data that moves is the small stuff: Forgejo repositories,
          Vaultwarden database, Copyparty file index, and service configs. The actual binary blobs
          (the photos, the media library) live on Beast, where they are produced.
        </p>

        <p>
          The cost math is what sold me on doing this in the first place. The total cost is roughly{" "}
          <strong>~€60/yr</strong>, with Cloudflare and Tailscale on the personal tier. That covers
          the whole stack: Git hosting, password sync, file server, status page, this site, the
          charts, plus a private mesh VPN across all my devices. The managed equivalent &mdash;
          GitHub Pro, Bitwarden Premium, Google Photos 200GB, Dropbox Plus, StatusCake Solo, Vercel
          Pro &mdash; comes out to roughly <strong>~$558/yr</strong>, and at the end of it I still
          do not own a single byte of my data.
        </p>

        <p>
          The thing nobody tells you about building infrastructure is that it teaches you more about
          the cloud than any certification. I learned DNS propagation and CNAMEs and the difference
          between a floating IP and a primary IP. I learned how TLS works end to end because
          Cloudflare handled the public side and I had to figure out what was happening on the
          origin side. I learned Docker networking by binding services to the wrong interface and
          watching them stop being reachable. I learned systemd by debugging a{" "}
          <code>cloudflared</code> unit that would not start on boot. I learned about defense in
          depth by sketching the failure modes on a whiteboard and noticing that the layers covered
          for each other.
        </p>

        <p>
          The cost of convenience is paid in trust, and trust is the one thing you cannot patch.
          Every service that asks me to upload my passwords, my photos, my source code, my files, is
          asking me to believe that it will still be there in five years, will still respect the
          access controls it advertises, and will still not be the one thing that gets breached. I
          stopped being willing to make that bet. The Hetzner box is not the cheapest way to host a
          Git server, but it is the only one where the answer to &ldquo;who has access to my
          repos&rdquo; is &ldquo;me.&rdquo;
        </p>

        <hr />

        <p>
          Verified public endpoints:{" "}
          <a
            href="https://git.m4marvin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-action-link"
          >
            <span className="link-label">git.m4marvin.com</span>
            <ArrowUpRight
              className="ext-hint inline-block size-3.5 align-text-bottom"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
          ,{" "}
          <a
            href="https://omamic.m4marvin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-action-link"
          >
            <span className="link-label">omamic.m4marvin.com</span>
            <ArrowUpRight
              className="ext-hint inline-block size-3.5 align-text-bottom"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
          ,{" "}
          <a
            href="https://swapdock.m4marvin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-action-link"
          >
            <span className="link-label">swapdock.m4marvin.com</span>
            <ArrowUpRight
              className="ext-hint inline-block size-3.5 align-text-bottom"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
          , and{" "}
          <a
            href="https://charts.m4marvin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-action-link"
          >
            <span className="link-label">charts.m4marvin.com</span>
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
