import React, { useEffect, useState } from "react";
import { HudOverlay } from "./HudOverlay";

export function HeroSection() {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#080A0F]" style={{ paddingTop: "64px" }}>
      <HudOverlay coordX="0048" coordY="0120" />

      {/* Radial glow */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(0,212,255,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-[1280px] mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-12 lg:gap-0 items-center py-20">
        {/* Left column */}
        <div className="flex flex-col gap-8 z-10">
          {/* Eyebrow */}
          <div className="flex items-center gap-2">
            <span className="text-[#00D4FF] text-xs tracking-[0.3em] uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              ◈ NEXUS-7 AUGMENTATION SYSTEM / BUILD 4.2.1
            </span>
          </div>

          {/* Hero H1 */}
          <div className="flex flex-col leading-none gap-1">
            <h1
              className="text-[#E8EDF5] uppercase"
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(48px, 8vw, 96px)",
                letterSpacing: "0.05em",
                lineHeight: 1.0,
              }}
            >
              HUMAN
            </h1>
            <h1
              className="uppercase"
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(48px, 8vw, 96px)",
                letterSpacing: "0.05em",
                lineHeight: 1.0,
                color: "#E8EDF5",
                textShadow: glitch
                  ? "-3px 0 #FF2D55, 3px 0 #00D4FF"
                  : "-1px 0 rgba(255,45,85,0.3), 1px 0 rgba(0,212,255,0.3)",
                transition: "text-shadow 0.05s",
              }}
            >
              REIMAGINED.
            </h1>
            <h1
              className="text-[#00D4FF] uppercase"
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(48px, 8vw, 96px)",
                letterSpacing: "0.05em",
                lineHeight: 1.0,
              }}
            >
              ENHANCED.
            </h1>
          </div>

          {/* Subheadline */}
          <p
            className="text-[#B8C4D4] max-w-[460px]"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: "18px", lineHeight: 1.7 }}
          >
            The boundary between organic and machine was never a limitation. It was an invitation.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <button
              className="bg-[#00D4FF] text-[#080A0F] px-6 py-3 text-sm tracking-[0.15em] hover:bg-[#00BFEE] transition-colors cursor-pointer"
              style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}
            >
              [REQUEST ACCESS]
            </button>
            <button
              className="border border-[#00D4FF] text-[#00D4FF] px-6 py-3 text-sm tracking-[0.15em] hover:bg-[#00D4FF]/10 transition-colors cursor-pointer"
              style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}
            >
              [VIEW SCHEMATICS]
            </button>
          </div>

          {/* Micro stats */}
          <div className="flex flex-wrap gap-8 pt-4 border-t border-[#1A1F2E]">
            {[
              { value: "247,000", label: "UNITS DEPLOYED" },
              { value: "99.7%", label: "UPTIME RECORDED" },
              { value: "0.3ms", label: "NEURAL LATENCY" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span
                  className="text-[#E8EDF5] text-xl"
                  style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 500 }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-[#B8C4D4] text-[11px] tracking-[0.2em]"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column — HUD visual */}
        <div className="relative flex items-center justify-center h-[500px] lg:h-[600px] z-10">
          {/* Cyborg eye / mechanical figure illustration */}
          <div className="relative w-[320px] h-[320px] lg:w-[400px] lg:h-[400px]">
            {/* Outer rotating ring */}
            <div
              className="absolute inset-0 rounded-full border border-[#00D4FF]/30"
              style={{ animation: "spin 12s linear infinite" }}
            />
            <div
              className="absolute inset-4 rounded-full border border-[#00D4FF]/20"
              style={{ animation: "spin 8s linear infinite reverse" }}
            />

            {/* SVG cyborg eye */}
            <svg
              viewBox="0 0 300 300"
              className="absolute inset-0 w-full h-full"
              fill="none"
            >
              {/* Outer iris ring */}
              <circle cx="150" cy="150" r="130" stroke="#1A1F2E" strokeWidth="2" />
              <circle cx="150" cy="150" r="120" stroke="#00D4FF" strokeWidth="0.5" opacity="0.4" />
              {/* Iris detail rings */}
              {[90, 70, 50].map((r) => (
                <circle key={r} cx="150" cy="150" r={r} stroke="#1A1F2E" strokeWidth="1" />
              ))}
              {/* Iris lines */}
              {Array.from({ length: 24 }, (_, i) => {
                const angle = (i * 15 * Math.PI) / 180;
                const x1 = 150 + 50 * Math.cos(angle);
                const y1 = 150 + 50 * Math.sin(angle);
                const x2 = 150 + 115 * Math.cos(angle);
                const y2 = 150 + 115 * Math.sin(angle);
                return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#00D4FF" strokeWidth="0.3" opacity="0.3" />;
              })}
              {/* Pupil */}
              <circle cx="150" cy="150" r="38" fill="#080A0F" />
              <circle cx="150" cy="150" r="35" stroke="#00D4FF" strokeWidth="1.5" />
              <circle cx="150" cy="150" r="20" fill="#00D4FF" opacity="0.15" />
              <circle cx="150" cy="150" r="8" fill="#00D4FF" opacity="0.8" />
              <circle cx="150" cy="150" r="3" fill="#080A0F" />
              {/* Highlight */}
              <circle cx="135" cy="135" r="4" fill="#E8EDF5" opacity="0.6" />
              {/* Scanning arc */}
              <path
                d="M 150 30 A 120 120 0 0 1 270 150"
                stroke="#00D4FF"
                strokeWidth="2"
                opacity="0.6"
                strokeLinecap="round"
              >
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0 150 150"
                  to="360 150 150"
                  dur="4s"
                  repeatCount="indefinite"
                />
              </path>
              {/* Targeting crosshairs */}
              <line x1="150" y1="40" x2="150" y2="60" stroke="#FF2D55" strokeWidth="1" opacity="0.7" />
              <line x1="150" y1="240" x2="150" y2="260" stroke="#FF2D55" strokeWidth="1" opacity="0.7" />
              <line x1="40" y1="150" x2="60" y2="150" stroke="#FF2D55" strokeWidth="1" opacity="0.7" />
              <line x1="240" y1="150" x2="260" y2="150" stroke="#FF2D55" strokeWidth="1" opacity="0.7" />
            </svg>

            {/* HUD readout labels */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
              <div className="w-[1px] h-6 bg-[#00D4FF]/40" />
              <span className="text-[10px] text-[#00D4FF] whitespace-nowrap" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                [NEURAL LINK: ACTIVE]
              </span>
            </div>

            <div className="absolute -right-8 top-1/2 -translate-y-1/2 flex items-center gap-1">
              <div className="h-[1px] w-6 bg-[#00D4FF]/40" />
              <span className="text-[10px] text-[#00FF88] whitespace-nowrap" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                SYNC: 100%
              </span>
            </div>

            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
              <span className="text-[10px] text-[#00D4FF] whitespace-nowrap" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                CORE TEMP: 36.6°C
              </span>
              <div className="w-[1px] h-6 bg-[#00D4FF]/40" />
            </div>
          </div>

          {/* EEG waveform bar */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-[3px]">
            {Array.from({ length: 20 }, (_, i) => (
              <div
                key={i}
                className="bg-[#00FF88]"
                style={{
                  width: `${4 + Math.abs(Math.sin(i * 0.9)) * 16}px`,
                  height: "3px",
                  opacity: 0.4 + Math.abs(Math.sin(i * 0.9)) * 0.6,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
