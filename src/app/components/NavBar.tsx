import React, { useState, useEffect } from "react";

export function NavBar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.documentElement;
      const progress = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      {/* Progress line */}
      <div className="fixed top-0 left-0 right-0 h-[1px] z-[100] bg-[#1A1F2E]">
        <div
          className="h-full bg-[#00D4FF] transition-all duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav
        className="fixed top-[1px] left-0 right-0 z-50 border-b border-[#1A1F2E]"
        style={{
          background: "rgba(8,10,15,0.85)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
        }}
      >
        <div className="max-w-[1280px] mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 flex items-center justify-center">
              <svg viewBox="0 0 32 32" width="32" height="32">
                <polygon
                  points="16,2 28,9 28,23 16,30 4,23 4,9"
                  fill="none"
                  stroke="#00D4FF"
                  strokeWidth="1.5"
                />
                <polygon
                  points="16,8 22,12 22,20 16,24 10,20 10,12"
                  fill="#00D4FF"
                  opacity="0.15"
                />
                <line x1="16" y1="2" x2="16" y2="30" stroke="#00D4FF" strokeWidth="0.5" opacity="0.4" />
                <line x1="4" y1="9" x2="28" y2="23" stroke="#00D4FF" strokeWidth="0.5" opacity="0.4" />
                <line x1="28" y1="9" x2="4" y2="23" stroke="#00D4FF" strokeWidth="0.5" opacity="0.4" />
                <circle cx="16" cy="16" r="2" fill="#00D4FF" />
              </svg>
            </div>
            <span
              className="text-[#E8EDF5] tracking-[0.2em] text-base hidden sm:block"
              style={{ fontFamily: "'Orbitron', sans-serif", fontWeight: 700 }}
            >
              NEXUS-7
            </span>
          </div>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8">
            {["SYSTEMS", "AUGMENTS", "DATA", "PROTOCOL"].map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link.toLowerCase())}
                className="text-[#B8C4D4] hover:text-[#00D4FF] transition-colors text-xs tracking-[0.25em] cursor-pointer"
                style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
              >
                {link}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollTo("waitlist")}
              className="border border-[#00D4FF] text-[#00D4FF] hover:bg-[#00D4FF]/10 transition-colors px-4 py-2 text-xs tracking-[0.2em] cursor-pointer hidden sm:block"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              [INITIALIZE]
            </button>
            <button
              className="md:hidden text-[#B8C4D4] hover:text-[#00D4FF]"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M3 12h18M3 6h18M3 18h18" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#1A1F2E] bg-[#080A0F] px-6 py-4 flex flex-col gap-4">
            {["SYSTEMS", "AUGMENTS", "DATA", "PROTOCOL"].map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link.toLowerCase())}
                className="text-[#B8C4D4] hover:text-[#00D4FF] transition-colors text-xs tracking-[0.25em] text-left"
                style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
              >
                {link}
              </button>
            ))}
            <button
              onClick={() => scrollTo("waitlist")}
              className="border border-[#00D4FF] text-[#00D4FF] px-4 py-2 text-xs tracking-[0.2em] text-left w-fit"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              [INITIALIZE]
            </button>
          </div>
        )}
      </nav>
    </>
  );
}
