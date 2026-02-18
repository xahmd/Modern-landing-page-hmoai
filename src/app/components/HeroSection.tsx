"use client";

import { Reveal } from "./Reveal";

export function HeroSection() {
  return (
    <section className="flex flex-1 flex-col items-center px-6 pt-[200px] pb-[102px] text-center md:px-[120px] md:pt-[280px]">
      <Reveal
        className="flex max-w-[780px] flex-col items-center gap-10"
        delay={80}
      >
        <div className="inline-flex items-center gap-3 rounded-[20px] border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
          <span className="h-1 w-1 rounded-full bg-white" />
          <span className="text-[13px] font-medium text-white/60">
            HMO Model - by xahmed.dev
          </span>
          <span className="text-[13px] font-medium text-white">
            May 1, 2026
          </span>
        </div>

        <div className="max-w-[613px]">
          <h1 className="bg-gradient-to-br from-white via-white/80 to-transparent bg-clip-text text-[36px] font-medium leading-[1.28] text-transparent md:text-[56px]">
            Web3 at the Speed of Experience
          </h1>
        </div>

        <p className="mt-2 max-w-[680px] text-[15px] font-normal leading-relaxed text-white/70">
          Powering seamless experiences and real-time connections, EOS is the
          base for creators who move with purpose, leveraging resilience, speed,
          and scale to shape the future.
        </p>

        <div className="mt-6">
          <button className="relative inline-flex items-center justify-center rounded-full border-[0.6px] border-white/80 px-[2px] py-[2px]">
            <div className="relative inline-flex items-center justify-center rounded-full bg-white px-[29px] py-[11px]">
              <span className="text-[14px] font-medium leading-none text-black">
                Join Waitlist
              </span>
            </div>
          </button>
        </div>
      </Reveal>
    </section>
  );
}

