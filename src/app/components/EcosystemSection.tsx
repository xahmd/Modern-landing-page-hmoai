import { Reveal } from "./Reveal";

export function EcosystemSection() {
  return (
    <section
      id="resources"
      className="relative z-10 w-full overflow-hidden bg-gradient-to-b from-black via-black/95 to-black px-6 py-20 text-white md:px-[120px] md:py-28"
    >
      {/* Background texture / particles */}
      <div className="pointer-events-none absolute inset-0">
        {/* Soft vignette to match hero mood */}
        <div className="absolute inset-[-80px] bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),transparent_55%)] opacity-90" />

        {/* Subtle diagonal light streaks */}
        <div className="absolute left-0 top-16 h-px w-64 -rotate-3 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-70" />
        <div className="absolute right-8 bottom-10 h-px w-52 rotate-6 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-70" />

        {/* Sparse particle dots, similar to hero meteors */}
        <div className="absolute right-16 top-1/3 h-1.5 w-1.5 rounded-full bg-white/85 shadow-[0_0_14px_rgba(255,255,255,0.9)]" />
        <div className="absolute left-20 bottom-24 h-1 w-1 rounded-full bg-white/75 shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
        <div className="absolute left-1/3 top-1/4 h-1 w-1 rounded-full bg-white/60 shadow-[0_0_10px_rgba(255,255,255,0.7)]" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-12 md:flex-row md:items-start md:gap-16">
        <Reveal className="relative flex-1 space-y-5" delay={80}>
          <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-white/60">
            RESOURCES
          </p>
          <h2 className="max-w-xl text-[28px] font-medium leading-[1.3] md:text-[34px]">
            An ecosystem for teams that ship.
          </h2>
          <p className="max-w-md text-[14px] leading-relaxed text-white/65">
            Docs, starters, and observability that match the pace of modern
            product teams. Everything you need to move from idea to mainnet.
          </p>
        </Reveal>

        <div className="relative flex-1">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                label: "Documentation",
                title: "EOS developer hub",
                body: "Concepts, guides, and references designed for product-focused teams, not protocol researchers.",
              },
              {
                label: "Starter Kits",
                title: "Production-ready templates",
                body: "Drop-in Next.js and backend starters wired to EOS so you can ship in days, not months.",
              },
              {
                label: "Monitoring",
                title: "Live chain analytics",
                body: "Stream logs, metrics, and traces into your existing observability stack with minimal glue code.",
              },
              {
                label: "Community",
                title: "Office hours & channels",
                body: "Meet other teams building on EOS, share patterns, and get unblock-fast support.",
              },
            ].map((item, index) => (
              <Reveal key={item.label} delay={120 + index * 80}>
                <article className="relative flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/10 hover:shadow-[0_18px_55px_rgba(0,0,0,0.7)]">
                  <div className="pointer-events-none absolute inset-px rounded-2xl border border-white/5 opacity-0 mix-blend-screen blur-sm transition-opacity duration-300 hover:opacity-100" />
                  <div className="mb-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white/55">
                    <span className="h-1 w-6 rounded-full bg-gradient-to-r from-cyan-400/70 via-white/60 to-transparent" />
                    {item.label}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-[16px] font-medium text-white">
                      {item.title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-white/70">
                      {item.body}
                    </p>
                  </div>
                  <button className="mt-4 inline-flex items-center gap-2 text-[12px] font-medium text-white/80 transition-colors hover:text-white">
                    <span>Explore</span>
                    <span aria-hidden="true" className="inline-block">
                      <svg
                        className="h-3 w-3"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M4 12L12 4M12 4H6.5M12 4V9.5"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

