import React, { useEffect, useRef, useState } from "react";

const stats = [
  { value: 247000, display: "247,000", label: "UNITS ACTIVE", sub: "● LIVE", subColor: "#00FF88" },
  { value: 99.7, display: "99.7%", label: "UPTIME", sub: "▲ +0.1%", subColor: "#00FF88" },
  { value: 0.3, display: "0.3ms", label: "SYNC LATENCY", sub: "◈ RECORD LOW", subColor: "#00D4FF" },
  { value: 4.2, display: "4.2B", label: "NEURONS MAPPED", sub: "◈ AND COUNTING", subColor: "#00D4FF" },
];

function StatItem({ stat, delay }: { stat: typeof stats[0]; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          setAnimated(true);
          const start = Date.now() + delay;
          const duration = 1800;
          const tick = () => {
            const elapsed = Date.now() - start;
            if (elapsed < 0) { requestAnimationFrame(tick); return; }
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(eased);
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [animated, delay]);

  const displayVal = animated ? stat.display : "---";

  return (
    <div ref={ref} className="flex flex-col items-center gap-2 py-8 px-6 relative">
      <span
        className="text-[#00D4FF]"
        style={{
          fontFamily: "'Orbitron', sans-serif",
          fontWeight: 900,
          fontSize: "clamp(36px, 5vw, 64px)",
          letterSpacing: "0.02em",
          opacity: animated ? 1 : 0.3,
          transition: "opacity 0.4s",
        }}
      >
        {displayVal}
      </span>
      <span
        className="text-[#B8C4D4] text-xs tracking-[0.25em] uppercase"
        style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
      >
        {stat.label}
      </span>
      <span
        className="text-[11px] tracking-[0.15em]"
        style={{ fontFamily: "'JetBrains Mono', monospace", color: stat.subColor }}
      >
        {stat.sub}
      </span>
    </div>
  );
}

export function StatsSection() {
  return (
    <section id="data" className="relative bg-[#0D1117] border-t border-b border-[#1A1F2E] overflow-hidden">
      {/* CRT scan lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.03) 3px, rgba(0,0,0,0.03) 4px)",
        }}
      />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#1A1F2E]">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} delay={i * 150} />
          ))}
        </div>
      </div>
    </section>
  );
}
