import React, { useEffect, useRef, useState } from "react";
import { HudOverlay } from "./HudOverlay";

const systems = [
  {
    id: "SYS-01",
    icon: (
      <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="16" cy="16" r="4" />
        <path d="M16 2v4M16 26v4M2 16h4M26 16h4" />
        <path d="M6.3 6.3l2.8 2.8M22.9 22.9l2.8 2.8M25.7 6.3l-2.8 2.8M9.1 22.9l-2.8 2.8" />
        <circle cx="16" cy="16" r="10" strokeOpacity="0.3" />
      </svg>
    ),
    title: "NEURAL SYNC",
    body: "Direct-to-cortex interface with 0.3ms latency. Seamless bidirectional data transfer between biological neural pathways and the NEXUS-7 processing core.",
    fill: 97,
  },
  {
    id: "SYS-02",
    icon: (
      <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="16" cy="16" r="8" />
        <circle cx="16" cy="16" r="3" fill="#00D4FF" fillOpacity="0.3" stroke="#00D4FF" />
        <path d="M4 16c0-6.6 5.4-12 12-12M28 16c0 6.6-5.4 12-12 12" strokeOpacity="0.4" />
        <path d="M7 7l2.5 2.5M22.5 22.5L25 25M7 25l2.5-2.5M22.5 9.5L25 7" strokeOpacity="0.5" />
      </svg>
    ),
    title: "OPTICAL ARRAY",
    body: "240Hz visual processing with thermal and UV overlays. See beyond the visible spectrum with zero additional cognitive load.",
    fill: 89,
  },
  {
    id: "SYS-03",
    icon: (
      <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round">
        <rect x="8" y="4" width="16" height="24" rx="1" />
        <line x1="12" y1="10" x2="20" y2="10" />
        <line x1="12" y1="14" x2="20" y2="14" />
        <line x1="12" y1="18" x2="16" y2="18" />
        <line x1="4" y1="16" x2="8" y2="16" />
        <line x1="24" y1="16" x2="28" y2="16" />
      </svg>
    ),
    title: "EXOSKELETON FRAME",
    body: "Titanium-carbon composite lattice providing 40% weight reduction with 300% tensile strength increase over standard biological structure.",
    fill: 82,
  },
  {
    id: "SYS-04",
    icon: (
      <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round">
        <path d="M16 4c-4.4 0-8 3.6-8 8 0 6 8 16 8 16s8-10 8-16c0-4.4-3.6-8-8-8z" />
        <circle cx="16" cy="12" r="3" />
        <path d="M10 20c-2 1-3 2.5-3 4" strokeOpacity="0.5" />
        <path d="M22 20c2 1 3 2.5 3 4" strokeOpacity="0.5" />
      </svg>
    ),
    title: "BIO-REGULATOR",
    body: "Autonomous hormone and metabolic optimization. Real-time biochemical monitoring with adaptive microinjection protocols.",
    fill: 94,
  },
  {
    id: "SYS-05",
    icon: (
      <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round">
        <polygon points="16,4 28,10 28,22 16,28 4,22 4,10" />
        <circle cx="16" cy="16" r="5" />
        <path d="M16 11v-4M16 25v-4M11 16H7M25 16h-4" strokeOpacity="0.5" />
      </svg>
    ),
    title: "THREAT ANALYSIS",
    body: "Real-time environment scanning and risk scoring at 10,000 threat vectors per second. Instant response protocol activation.",
    fill: 78,
  },
  {
    id: "SYS-06",
    icon: (
      <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round">
        <rect x="4" y="8" width="14" height="16" rx="1" />
        <path d="M18 12h6l4 4-4 4h-6" />
        <line x1="8" y1="13" x2="14" y2="13" />
        <line x1="8" y1="17" x2="14" y2="17" />
        <line x1="8" y1="21" x2="12" y2="21" />
      </svg>
    ),
    title: "REMOTE OPS",
    body: "Encrypted telemetry and remote firmware updates via quantum-secured channels. Full diagnostic access from any authorized node.",
    fill: 91,
  },
];

function FeatureCard({ sys, index }: { sys: typeof systems[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [barFill, setBarFill] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          setTimeout(() => setBarFill(sys.fill), 200 + index * 80);
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [sys.fill, index]);

  return (
    <div
      ref={ref}
      className="relative bg-[#0D1117] border border-[#1A1F2E] border-l-2 p-6 group hover:-translate-y-1 transition-all duration-200 cursor-default"
      style={{
        borderLeftColor: "#00D4FF",
        boxShadow: "0 0 0 rgba(0,212,255,0)",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 24px rgba(0,212,255,0.12)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "0 0 0 rgba(0,212,255,0)";
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <span
          className="text-[#00D4FF] text-[11px]"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          [{sys.id}]
        </span>
      </div>
      <div className="mb-4">{sys.icon}</div>
      <h3
        className="text-[#E8EDF5] mb-3 text-xl tracking-wide"
        style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}
      >
        {sys.title}
      </h3>
      <p
        className="text-[#B8C4D4] mb-6"
        style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: "15px", lineHeight: 1.7 }}
      >
        {sys.body}
      </p>
      {/* Progress bar */}
      <div className="mt-auto">
        <div className="flex justify-between mb-1">
          <span className="text-[10px] text-[#B8C4D4]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            EFFICIENCY
          </span>
          <span className="text-[10px] text-[#00D4FF]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            {sys.fill}%
          </span>
        </div>
        <div className="h-[2px] bg-[#1A1F2E] w-full">
          <div
            className="h-full bg-[#00D4FF] transition-all duration-1000 ease-out"
            style={{ width: `${barFill}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export function SystemsSection() {
  return (
    <section id="systems" className="relative bg-[#080A0F] py-28 overflow-hidden">
      <HudOverlay showCoords coordX="0144" coordY="0480" />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        <div className="mb-14">
          <span
            className="text-[#00D4FF] text-xs tracking-[0.3em] block mb-3"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            ◈ CORE SYSTEMS
          </span>
          <h2
            className="text-[#E8EDF5] uppercase"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(28px, 4vw, 48px)",
              letterSpacing: "0.05em",
            }}
          >
            ENGINEERED FOR<br />WHAT COMES NEXT
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {systems.map((sys, i) => (
            <FeatureCard key={sys.id} sys={sys} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
