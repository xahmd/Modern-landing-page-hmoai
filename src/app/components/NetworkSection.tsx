import { Reveal } from "./Reveal";

export function NetworkSection() {
  return (
    <section
      id="network"
      className="relative z-10 w-full overflow-hidden bg-black px-6 py-20 text-white md:px-[120px] md:py-28"
    >
      {/* Calm backdrop that matches hero */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.05),transparent_60%)] opacity-80" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-40" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-start md:gap-16">
        <Reveal className="flex-1 space-y-5" delay={80}>
          <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-white/60">
            OPERATIONS
          </p>
          <h2 className="max-w-xl text-[28px] font-medium leading-[1.3] md:text-[34px]">
            A network your SREs can trust.
          </h2>
          <p className="max-w-md text-[14px] leading-relaxed text-white/65">
            EOS is built with the same rigor as the products that run on it:
            observability first, clear guarantees, and incident workflows that
            plug into how you already operate.
          </p>

          <ul className="mt-4 space-y-3 text-[13px] text-white/75">
            <li className="flex gap-3">
              <span className="mt-[2px] h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
              <span>
                SLA-backed uptime with transparent history and post-incident
                reports.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-[2px] h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
              <span>
                Native hooks into on-call tooling so signals land where your
                teams live.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-[2px] h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
              <span>
                Progressive degradation strategies that keep core experiences
                responsive under load.
              </span>
            </li>
          </ul>
        </Reveal>

        <Reveal className="flex-1" delay={150}>
          <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-md">
            <div className="mb-1 text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">
              RUNBOOK SNAPSHOT
            </div>
            <div className="space-y-3 text-[12px] text-white/80">
              <div className="flex items-center justify-between rounded-2xl bg-black/70 px-4 py-3">
                <span className="text-white/70">Signal</span>
                <span className="text-white/50">Action</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-black/80 px-4 py-3">
                <span className="text-white/75">Latency spike detected</span>
                <span className="rounded-full bg-white/10 px-3 py-[2px] text-[11px] text-white/75">
                  Auto route to secondary regions
                </span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-black/80 px-4 py-3">
                <span className="text-white/75">Validator offline</span>
                <span className="rounded-full bg-white/10 px-3 py-[2px] text-[11px] text-white/75">
                  Rotate &amp; notify on-call
                </span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-black/80 px-4 py-3">
                <span className="text-white/75">Throughput at threshold</span>
                <span className="rounded-full bg-white/10 px-3 py-[2px] text-[11px] text-white/75">
                  Scale out capacity window
                </span>
              </div>
            </div>

            <p className="mt-3 text-[11px] text-white/55">
              Plug these operational signals into your own dashboards and
              automations, or adopt them as-is to bootstrap your on-chain run
              books.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

