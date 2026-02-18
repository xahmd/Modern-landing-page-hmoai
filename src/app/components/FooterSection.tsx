import { Reveal } from "./Reveal";

export function FooterSection() {
  return (
    <footer
      className="relative z-10 w-full overflow-hidden bg-black px-6 pt-10 pb-10 text-white md:px-[120px] md:pt-14 md:pb-14"
      aria-label="Footer"
    >
      {/* Subtle top separator + glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),transparent_55%)] opacity-80" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl">
        <Reveal
          className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between"
          delay={60}
        >
          <div className="space-y-6 md:max-w-md">
            <h3 className="select-none text-left text-[48px] font-medium leading-none tracking-[-0.05em] text-white/90 md:text-[88px]">
              HMO AI
            </h3>
            <p className="max-w-sm text-[13px] leading-relaxed text-white/60">
              HMO AI helps teams craft Web3 landing experiences that feel fast,
              modern, and resilient—without losing the details that make users
              stay.
            </p>
          </div>

          <div className="grid w-full gap-8 md:max-w-[460px] md:grid-cols-3">
            <FooterCol
              title="Product"
              links={[
                { label: "Features", href: "#features" },
                { label: "Developers", href: "#developers" },
                { label: "Get Started", href: "#get-started" },
                { label: "Resources", href: "#resources" },
              ]}
            />
            <FooterCol
              title="Company"
              links={[
                { label: "About", href: "#" },
                { label: "Careers", href: "#" },
                { label: "Contact", href: "#" },
              ]}
            />
            <FooterCol
              title="Legal"
              links={[
                { label: "Privacy", href: "#" },
                { label: "Terms", href: "#" },
                { label: "Security", href: "#" },
              ]}
            />
          </div>
        </Reveal>

        <Reveal
          className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between"
          delay={120}
        >
          <p className="text-[12px] text-white/50">
            © {new Date().getFullYear()} HMO AI. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-[12px] text-white/55">
            <a className="hover:text-white" href="#">
              Status
            </a>
            <a className="hover:text-white" href="#">
              X
            </a>
            <a className="hover:text-white" href="#">
              GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}

type FooterLink = { label: string; href: string };

function FooterCol({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div className="space-y-4">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">
        {title}
      </p>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-[13px] text-white/65 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

