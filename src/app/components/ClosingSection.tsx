import { Reveal } from "./Reveal";

export function ClosingSection() {
  return (
    <section
      id="closing-cta"
      className="relative z-10 w-full overflow-hidden bg-black px-6 py-20 text-white md:px-[120px] md:py-24"
    >
      {/* Soft background accent */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),transparent_60%)] opacity-90" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-50" />
      </div>

      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
        <Reveal delay={60}>
          <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-white/60">
            READY WHEN YOU ARE
          </p>
          <h2 className="mt-4 max-w-2xl text-[30px] font-medium leading-[1.3] md:text-[38px]">
            Turn your next product into an experience people can&apos;t put
            down.
          </h2>
          <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-white/65">
            Join teams using EOS to power realtime, resilient experiences—from
            wallets and games to creator tools and beyond. Early access is
            open; spots are limited so we can stay close to every launch.
          </p>
        </Reveal>

        <Reveal className="mt-4 flex flex-col items-center gap-4 md:flex-row" delay={120}>
          <button className="relative inline-flex items-center justify-center rounded-full border-[0.6px] border-white/80 px-[2px] py-[2px]">
            <div className="relative inline-flex items-center justify-center rounded-full bg-white px-[32px] py-[12px]">
              <span className="text-[14px] font-medium leading-none text-black">
                Join the early access waitlist
              </span>
            </div>
          </button>

          <button className="inline-flex items-center gap-2 text-[13px] font-medium text-white/75 transition-colors hover:text-white">
            <span>Talk to the team</span>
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
        </Reveal>

        <Reveal className="mt-4 flex flex-wrap items-center justify-center gap-3 text-[11px] text-white/45" delay={160}>
          <span>No complex token commitments</span>
          <span className="h-1 w-1 rounded-full bg-white/40" />
          <span>Guided migration paths for existing apps</span>
          <span className="h-1 w-1 rounded-full bg-white/40" />
          <span>Designed to sit quietly behind great UX</span>
        </Reveal>
      </div>
    </section>
  );
}

