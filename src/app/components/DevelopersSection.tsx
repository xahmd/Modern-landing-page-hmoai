"use client";

import { Reveal } from "./Reveal";

export function DevelopersSection() {
  return (
    <section
      id="developers"
      className="relative z-10 w-full bg-black px-6 py-20 text-white md:px-[120px] md:py-28"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 md:flex-row md:items-start md:gap-16">
        <Reveal className="flex-1 space-y-5" delay={80}>
          <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-white/60">
            DEVELOPERS
          </p>
          <h2 className="max-w-xl text-[28px] font-medium leading-[1.3] md:text-[34px]">
            Ship Web3 without rewriting how you build.
          </h2>
          <p className="max-w-md text-[14px] leading-relaxed text-white/65">
            EOS slots cleanly into modern product stacks: HTTP APIs, SDKs, and
            realtime streams instead of protocol trivia. Focus on flows, not
            gas.
          </p>
          <ol className="mt-6 space-y-3 text-[13px] text-white/70">
            <li className="flex gap-3">
              <span className="mt-[2px] h-5 w-5 rounded-full border border-white/20 text-center text-[11px] leading-5">
                1
              </span>
              <div>
                <p className="font-medium text-white">Install the SDK</p>
                <p className="text-white/60">
                  Add EOS client libraries to your existing frontend or backend
                  services.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-[2px] h-5 w-5 rounded-full border border-white/20 text-center text-[11px] leading-5">
                2
              </span>
              <div>
                <p className="font-medium text-white">Connect your app</p>
                <p className="text-white/60">
                  Wire transactions and events into the flows your users already
                  understand.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-[2px] h-5 w-5 rounded-full border border-white/20 text-center text-[11px] leading-5">
                3
              </span>
              <div>
                <p className="font-medium text-white">Observe in realtime</p>
                <p className="text-white/60">
                  Stream on-chain state and metrics into your existing
                  dashboards and tooling.
                </p>
              </div>
            </li>
          </ol>
        </Reveal>

        <Reveal className="flex-1" delay={160}>
          <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-white/0 to-cyan-500/10 p-[1px] backdrop-blur-md">
            <div className="relative h-full rounded-[1.4rem] bg-black/90 p-5 md:p-6">
              <div className="mb-4 flex items-center justify-between text-[11px] text-white/50">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-500/80" />
                  <span className="h-2 w-2 rounded-full bg-yellow-400/80" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                </div>
                <span className="rounded-full bg-white/5 px-2 py-[2px] text-[10px] uppercase tracking-[0.18em]">
                  eos.ts
                </span>
              </div>

              <pre className="overflow-x-auto text-[12px] leading-relaxed text-white/80">
                <code>
                  {`import { createClient } from "@eos/sdk";

const client = createClient({
  endpoint: process.env.NEXT_PUBLIC_EOS_ENDPOINT!,
  apiKey: process.env.NEXT_PUBLIC_EOS_KEY!,
});

export async function sendExperiencePing(userId: string) {
  return client.tx.write({
    contract: "experience.eos",
    action: "ping",
    data: { user_id: userId, ts: Date.now() },
  });
}

export function subscribeToPresence(onEvent: (event: unknown) => void) {
  return client.stream.subscribe("presence.channel", onEvent);
}`}
                </code>
              </pre>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

