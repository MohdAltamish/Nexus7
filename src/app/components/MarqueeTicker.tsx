import React from "react";

const items = [
  "◈ TITANIUM ALLOY EXOSKELETON",
  "◈ QUANTUM NEURAL INTERFACE",
  "◈ BIO-SYNC PROTOCOL v4.2",
  "◈ ZERO-LAG SENSORY RELAY",
  "◈ OPTICAL ARRAY 240Hz",
  "◈ ENCRYPTED TELEMETRY UPLINK",
  "◈ AUTONOMOUS BIO-REGULATOR",
  "◈ NEURAL CORTEX BRIDGE",
];

export function MarqueeTicker() {
  const content = [...items, ...items];

  return (
    <div className="border-t border-b border-[#00D4FF] bg-[#0D1117] overflow-hidden py-3 relative">
      <div
        className="flex gap-12 whitespace-nowrap"
        style={{ animation: "marquee 30s linear infinite" }}
      >
        {content.map((item, i) => (
          <span
            key={i}
            className="text-[#B8C4D4] text-[13px]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {item}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
