import { Reveal } from "./Reveal";

export function LaunchSection() {
  return (
    <section
      id="get-started"
      className="relative z-10 w-full overflow-hidden bg-black px-6 py-20 text-white md:px-[120px] md:py-28"
    >
      {/* Subtle grid / glow background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.05),transparent_55%)] opacity-90" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-40" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px] opacity-10" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-center md:gap-16">
        <Reveal className="flex-1 space-y-5" delay={80}>
          <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-white/60">
            GET STARTED
          </p>
          <h2 className="max-w-xl text-[28px] font-medium leading-[1.3] md:text-[34px]">
            Go from idea to live experience in a single afternoon.
          </h2>
          <p className="max-w-md text-[14px] leading-relaxed text-white/65">
            A guided path for your first EOS-powered product: from cloning a
            starter to seeing your first realtime interaction on mainnet.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3 items-stretch">
            {[
              {
                step: "01",
                title: "Clone a starter",
                body: "Pick a Next.js or backend template that matches your stack.",
              },
              {
                step: "02",
                title: "Wire your flows",
                body: "Connect key moments in your UX to EOS transactions and streams.",
              },
              {
                step: "03",
                title: "Deploy & watch",
                body: "Ship to your environment and observe live behavior in dashboards.",
              },
            ].map((item, index) => (
              <Reveal key={item.step} delay={120 + index * 70} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 shadow-[0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-md">
                  <div className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">
                    {item.step}
                  </div>
                  <h3 className="text-[15px] font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-white/70">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal className="flex-1" delay={160}>
          <div className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] backdrop-blur-md">
            <div className="mb-5 flex items-center justify-between text-[11px] text-white/55">
              <span className="rounded-full bg-white/5 px-3 py-1 uppercase tracking-[0.18em]">
                Preview
              </span>
              <span className="text-white/45">First-session milestones</span>
            </div>
            <div className="space-y-4 text-[13px] text-white/80">
              <div className="flex items-center justify-between rounded-2xl bg-black/60 px-4 py-3">
                <span>Project created from starter</span>
                <span className="rounded-full bg-emerald-400/20 px-2 py-[2px] text-[11px] text-emerald-300">
                  ~2 min
                </span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-black/60 px-4 py-3">
                <span>First EOS transaction sent</span>
                <span className="rounded-full bg-emerald-400/20 px-2 py-[2px] text-[11px] text-emerald-300">
                  ~10 min
                </span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-black/60 px-4 py-3">
                <span>Realtime stream connected</span>
                <span className="rounded-full bg-emerald-400/20 px-2 py-[2px] text-[11px] text-emerald-300">
                  ~25 min
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button className="relative inline-flex items-center justify-center rounded-full border-[0.6px] border-white/80 px-[2px] py-[2px]">
                <div className="relative inline-flex items-center justify-center rounded-full bg-white px-[26px] py-[10px]">
                  <span className="text-[13px] font-medium leading-none text-black">
                    Start with a starter kit
                  </span>
                </div>
              </button>
              <span className="text-[12px] text-white/55">
                No credit card. Guided in-product tour.
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

