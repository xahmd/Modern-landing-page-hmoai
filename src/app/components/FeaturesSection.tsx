type Feature = {
  id: string;
  label: string;
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  {
    id: "latency",
    label: "Realtime Finality",
    title: "Sub-second confirmation without the trade-offs.",
    description:
      "EOS delivers near-instant settlement while preserving security and composability, so interactions feel native to the interface, not the chain.",
  },
  {
    id: "throughput",
    label: "Infinite Throughput",
    title: "Scale to millions of on-chain events.",
    description:
      "Stream high-frequency actions, state changes, and user interactions without hitting congestion ceilings or unpredictable gas walls.",
  },
  {
    id: "developer",
    label: "Built for Builders",
    title: "Modern primitives, familiar tooling.",
    description:
      "Ship faster with SDKs, indexed data, and observability baked in. From prototypes to production, the stack stays consistent.",
  },
  {
    id: "resilience",
    label: "Battle-tested Resilience",
    title: "Infra that doesn&apos;t flinch at volume.",
    description:
      "Redundant validators, geographically distributed infra, and self-healing orchestration keep your experiences available around the clock.",
  },
];

import { Reveal } from "./Reveal";

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative z-10 w-full overflow-hidden bg-black/95 px-6 py-20 text-white backdrop-blur-sm md:px-[120px] md:py-28"
    >
      {/* Background meteors / orbits */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-gradient-to-br from-white/15 via-white/0 to-transparent blur-3xl opacity-70" />
        <div className="absolute right-[-80px] top-1/3 h-52 w-52 rounded-full bg-gradient-to-tr from-cyan-400/20 via-white/0 to-transparent blur-3xl opacity-60" />
        <div className="absolute left-1/3 bottom-0 h-px w-72 -rotate-6 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-70" />
        <div className="absolute right-24 bottom-10 h-px w-40 rotate-3 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-80" />
        <div className="absolute left-10 top-1/2 h-1 w-1 animate-pulse rounded-full bg-white/80 shadow-[0_0_18px_rgba(255,255,255,0.8)]" />
        <div className="absolute right-32 top-20 h-1 w-1 animate-pulse rounded-full bg-cyan-300/80 shadow-[0_0_20px_rgba(34,211,238,0.9)]" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-12 md:gap-16">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4 text-left">
            <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-white/60">
              FEATURES
            </p>
            <h2 className="max-w-xl text-[28px] font-medium leading-[1.3] text-white md:text-[34px]">
              Infrastructure that moves at the speed of your product.
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-white/60">
            EOS abstracts the operational complexity of Web3 so your team can
            stay focused on experience design, not chain mechanics.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.id} delay={100 + index * 80}>
              <article className="group relative flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-white/30 hover:bg-white/8 hover:shadow-[0_18px_60px_rgba(0,0,0,0.7)]">
                <div className="pointer-events-none absolute inset-px rounded-3xl border border-white/5 opacity-0 mix-blend-screen blur-sm transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative flex flex-col gap-4">
                  <span className="inline-flex w-fit items-center rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/70">
                    {feature.label}
                  </span>
                  <h3 className="text-[17px] font-medium leading-snug text-white">
                    {feature.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-white/65">
                    {feature.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

