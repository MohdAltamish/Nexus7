import React from "react";

const reports = [
  {
    quote: "The neural sync eliminated every cognitive bottleneck I'd been fighting my entire career. Latency is immeasurable. I process threat vectors before they register consciously.",
    name: "OPERATIVE K. VASARA",
    role: "field.operator / tier-1",
    avatar: "KV",
    color: "#00D4FF",
  },
  {
    quote: "I replaced both eyes with the Optical Array eighteen months ago. The thermal overlay alone has prevented three ambush scenarios. The 240Hz refresh is something you have to experience.",
    name: "DR. MIRA SOLANO",
    role: "augmentation.surgeon / lead",
    avatar: "MS",
    color: "#00FF88",
  },
  {
    quote: "Skeletal reinforcement changed what recovery means. What would have been a career-ending impact was a 48-hour recalibration. The carbon lattice holds without any rejection markers.",
    name: "AGENT 7-ROOK",
    role: "deep.cover / classified",
    avatar: "7R",
    color: "#C9A84C",
  },
];

export function TestimonialsSection() {
  return (
    <section id="protocol" className="relative bg-[#0D1117] py-28">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="mb-14">
          <span
            className="text-[#00D4FF] text-xs tracking-[0.3em] block mb-3"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            ◈ FIELD REPORTS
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
            OPERATORS SPEAK
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reports.map((r) => (
            <div
              key={r.name}
              className="bg-[#080A0F] border border-[#1A1F2E] p-6 flex flex-col gap-6"
              style={{ borderTopWidth: "2px", borderTopColor: "#C9A84C" }}
            >
              {/* Avatar */}
              <div
                className="w-12 h-12 flex items-center justify-center border"
                style={{
                  borderColor: r.color,
                  background: `${r.color}10`,
                }}
              >
                <span
                  className="text-sm"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: r.color }}
                >
                  {r.avatar}
                </span>
              </div>

              {/* Quote */}
              <p
                className="text-[#B8C4D4] flex-1 italic"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", lineHeight: 1.7 }}
              >
                "{r.quote}"
              </p>

              {/* Attribution */}
              <div className="border-t border-[#1A1F2E] pt-4 flex flex-col gap-1">
                <span
                  className="text-[#E8EDF5] text-sm tracking-wide"
                  style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}
                >
                  {r.name}
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className="text-[10px] text-[#B8C4D4]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {r.role}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-2 h-2 rounded-full bg-[#00FF88]" style={{ animation: "pulse 2s ease-in-out infinite" }} />
                  <span
                    className="text-[10px] text-[#00FF88] tracking-[0.15em]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    ACTIVE
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}
