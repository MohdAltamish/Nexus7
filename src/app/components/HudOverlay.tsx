import React from "react";

interface HudOverlayProps {
  showCoords?: boolean;
  coordX?: string;
  coordY?: string;
  className?: string;
}

export function HudOverlay({ showCoords = true, coordX = "0048", coordY = "0120", className = "" }: HudOverlayProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* Fine grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
        }}
      />
      {/* Corner brackets */}
      <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#00D4FF]" />
      <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[#00D4FF]" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[#00D4FF]" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[#00D4FF]" />
      {/* Coordinate labels */}
      {showCoords && (
        <>
          <span
            className="absolute top-3 left-14 text-[10px] text-[#00D4FF]/40"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            [X:{coordX} Y:{coordY}]
          </span>
          <span
            className="absolute bottom-3 right-14 text-[10px] text-[#00D4FF]/40"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            [SYS:NOMINAL]
          </span>
        </>
      )}
    </div>
  );
}
