"use client";

import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/70 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.75)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 md:px-[120px]">
        <div className="flex items-center gap-10">
          <div className="flex h-[25px] w-[187px] items-center">
            <span className="text-sm font-medium tracking-[0.22em]">
              LOGOIPSUM
            </span>
          </div>

          <nav className="hidden items-center text-xs font-medium md:flex md:text-[14px]">
            <ul className="flex items-center gap-[30px]">
              <li>
                <a
                  href="#get-started"
                  className="text-[14px] font-medium text-white/90 transition-colors hover:text-white"
                >
                  Get Started
                </a>
              </li>
              <li>
                <a
                  href="#developers"
                  className="text-[14px] font-medium text-white/90 transition-colors hover:text-white"
                >
                  Developers
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="text-[14px] font-medium text-white/90 transition-colors hover:text-white"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#resources"
                  className="text-[14px] font-medium text-white/90 transition-colors hover:text-white"
                >
                  Resources
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex items-center">
          <button className="relative inline-flex items-center justify-center rounded-full border-[0.6px] border-white/70 px-[2px] py-[2px]">
            <div className="relative inline-flex items-center justify-center rounded-full bg-black px-[29px] py-[11px]">
              <span className="text-[14px] font-medium leading-none text-white">
                Join Waitlist
              </span>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}

