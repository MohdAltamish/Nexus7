import React, { useState } from "react";
import { HudOverlay } from "./HudOverlay";

const augments = [
  {
    id: "NEURAL",
    sku: "#NX-441",
    title: "NEURAL CORTEX BRIDGE",
    desc: "Direct synaptic interface chip embedded at the base of the skull. Enables full bidirectional data transmission between biological neurons and external processing nodes.",
    specs: [
      ["INTERFACE", "Direct Synaptic"],
      ["LATENCY", "0.3ms avg"],
      ["BANDWIDTH", "40 Gbps"],
      ["POWER", "12mW passive"],
      ["BIOCOMPAT", "Class A+"],
      ["WARRANTY", "Lifetime"],
    ],
    color: "#00D4FF",
    annotations: [
      { x: "30%", y: "20%", label: "PRIMARY NODE" },
      { x: "70%", y: "45%", label: "RELAY BUS" },
      { x: "20%", y: "65%", label: "BIO-INTERFACE" },
    ],
  },
  {
    id: "OPTICAL",
    sku: "#OX-220",
    title: "OPTICAL ARRAY MK-IV",
    desc: "Full ocular replacement with 240Hz refresh, thermal imaging, UV spectrum overlay, and 12x optical zoom. Integrated HUD projection for real-time data display.",
    specs: [
      ["REFRESH RATE", "240Hz"],
      ["SPECTRUM", "UV + Thermal"],
      ["ZOOM", "12x optical"],
      ["POWER", "8mW active"],
      ["RESOLUTION", "16K equiv."],
      ["FOV", "210°"],
    ],
    color: "#00FF88",
    annotations: [
      { x: "50%", y: "15%", label: "LENS ARRAY" },
      { x: "75%", y: "50%", label: "PROCESSOR" },
      { x: "30%", y: "75%", label: "OPTIC NERVE" },
    ],
  },
  {
    id: "SKELETAL",
    sku: "#SK-788",
    title: "CARBON EXO LATTICE",
    desc: "Full skeletal reinforcement using titanium-carbon composite lattice. 40% lighter than biological bone, 300% tensile strength increase. Modular joint replacement.",
    specs: [
      ["MATERIAL", "Ti-C Composite"],
      ["WEIGHT SAVE", "40%"],
      ["TENSILE", "+300%"],
      ["JOINTS", "Modular"],
      ["OSSEO", "Bioactive"],
      ["INSTALL", "8hr surgery"],
    ],
    color: "#C9A84C",
    annotations: [
      { x: "50%", y: "10%", label: "CERVICAL" },
      { x: "20%", y: "50%", label: "RIB CAGE" },
      { x: "65%", y: "70%", label: "PELVIS JOINT" },
    ],
  },
  {
    id: "DERMAL",
    sku: "#DX-103",
    title: "DERMAL ARMOR WEAVE",
    desc: "Sub-epidermal nanotube mesh providing impact resistance, thermal regulation, and integrated biometric sensing across 80% of body surface area.",
    specs: [
      ["COVERAGE", "80% body"],
      ["IMPACT RES.", "Class III"],
      ["THERMAL REG.", "±8°C range"],
      ["SENSORS", "Full biometric"],
      ["THICKNESS", "0.8mm"],
      ["FEEL", "Natural"],
    ],
    color: "#FF2D55",
    annotations: [
      { x: "40%", y: "25%", label: "MESH LAYER" },
      { x: "70%", y: "40%", label: "SENSOR NODE" },
      { x: "25%", y: "70%", label: "REGULATOR" },
    ],
  },
];

export function AugmentSelector() {
  const [active, setActive] = useState(0);
  const aug = augments[active];

  return (
    <section id="augments" className="relative bg-[#080A0F] py-28 overflow-hidden">
      <HudOverlay showCoords coordX="0288" coordY="0840" />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        <div className="mb-14">
          <span
            className="text-[#00D4FF] text-xs tracking-[0.3em] block mb-3"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            ◈ AUGMENTATION CATALOG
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
            CHOOSE YOUR<br />UPGRADE PATH
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
          {/* Tab list */}
          <div className="flex flex-row lg:flex-col gap-2">
            {augments.map((a, i) => (
              <button
                key={a.id}
                onClick={() => setActive(i)}
                className="text-left px-4 py-4 border border-[#1A1F2E] transition-all duration-200 cursor-pointer"
                style={{
                  borderLeftWidth: active === i ? "3px" : "1px",
                  borderLeftColor: active === i ? a.color : "#1A1F2E",
                  background: active === i ? "#1A1F2E" : "transparent",
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="text-xs tracking-[0.1em]"
                    style={{
                      fontFamily: "'Rajdhani', sans-serif",
                      fontWeight: 700,
                      color: active === i ? "#E8EDF5" : "#B8C4D4",
                    }}
                  >
                    {a.id}
                  </span>
                </div>
                <span
                  className="text-[11px] block"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    color: active === i ? a.color : "#B8C4D4",
                  }}
                >
                  {a.sku}
                </span>
              </button>
            ))}
          </div>

          {/* Preview panel */}
          <div className="bg-[#0D1117] border border-[#1A1F2E] relative overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_300px]">
              {/* Schematic visualization */}
              <div className="relative h-[300px] md:h-[440px] border-b md:border-b-0 md:border-r border-[#1A1F2E] flex items-center justify-center overflow-hidden">
                {/* Background */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `radial-gradient(circle at 50% 50%, ${aug.color}10 0%, transparent 60%)`,
                  }}
                />
                {/* Grid */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `linear-gradient(${aug.color}20 1px, transparent 1px), linear-gradient(90deg, ${aug.color}20 1px, transparent 1px)`,
                    backgroundSize: "24px 24px",
                  }}
                />

                {/* Central schematic SVG */}
                <svg viewBox="0 0 200 240" className="w-[140px] md:w-[180px] relative z-10" fill="none">
                  {/* Abstract human form schematic */}
                  <circle cx="100" cy="35" r="22" stroke={aug.color} strokeWidth="1" />
                  <line x1="100" y1="57" x2="100" y2="120" stroke={aug.color} strokeWidth="1.5" />
                  {/* Arms */}
                  <line x1="100" y1="70" x2="55" y2="110" stroke={aug.color} strokeWidth="1" />
                  <line x1="100" y1="70" x2="145" y2="110" stroke={aug.color} strokeWidth="1" />
                  {/* Hands */}
                  <circle cx="55" cy="112" r="4" stroke={aug.color} strokeWidth="1" />
                  <circle cx="145" cy="112" r="4" stroke={aug.color} strokeWidth="1" />
                  {/* Legs */}
                  <line x1="100" y1="120" x2="75" y2="190" stroke={aug.color} strokeWidth="1" />
                  <line x1="100" y1="120" x2="125" y2="190" stroke={aug.color} strokeWidth="1" />
                  {/* Feet */}
                  <line x1="75" y1="190" x2="60" y2="200" stroke={aug.color} strokeWidth="1" />
                  <line x1="125" y1="190" x2="140" y2="200" stroke={aug.color} strokeWidth="1" />
                  {/* Augment highlight dots */}
                  <circle cx="100" cy="35" r="4" fill={aug.color} opacity="0.8" />
                  <circle cx="100" cy="75" r="3" fill={aug.color} opacity="0.6" />
                  <circle cx="100" cy="95" r="3" fill={aug.color} opacity="0.6" />
                  <circle cx="55" cy="112" r="5" fill={aug.color} opacity="0.4" />
                  <circle cx="145" cy="112" r="5" fill={aug.color} opacity="0.4" />
                  {/* Scan lines on figure */}
                  {[65, 80, 95, 110].map((y) => (
                    <line key={y} x1="82" y1={y} x2="118" y2={y} stroke={aug.color} strokeWidth="0.3" opacity="0.3" />
                  ))}
                </svg>

                {/* Annotation callouts */}
                {aug.annotations.map((ann, i) => (
                  <div
                    key={i}
                    className="absolute flex items-center gap-1"
                    style={{ left: ann.x, top: ann.y, transform: "translateY(-50%)" }}
                  >
                    <div className="w-6 h-[1px]" style={{ background: aug.color, opacity: 0.5 }} />
                    <span
                      className="text-[9px] whitespace-nowrap"
                      style={{ fontFamily: "'JetBrains Mono', monospace", color: aug.color, opacity: 0.8 }}
                    >
                      {ann.label}
                    </span>
                  </div>
                ))}

                {/* Corner labels */}
                <span
                  className="absolute top-3 left-3 text-[10px]"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: aug.color }}
                >
                  {aug.id} / SCHEMATIC
                </span>
              </div>

              {/* Spec sheet */}
              <div className="p-6 flex flex-col gap-6">
                <div>
                  <h3
                    className="text-[#E8EDF5] mb-2 text-xl"
                    style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}
                  >
                    {aug.title}
                  </h3>
                  <p
                    className="text-[#B8C4D4] text-[14px]"
                    style={{ fontFamily: "'Inter', sans-serif", lineHeight: 1.7 }}
                  >
                    {aug.desc}
                  </p>
                </div>

                {/* Spec table */}
                <div className="border border-[#1A1F2E]">
                  {aug.specs.map(([key, val], i) => (
                    <div
                      key={key}
                      className={`flex justify-between px-3 py-2 ${i < aug.specs.length - 1 ? "border-b border-[#1A1F2E]" : ""}`}
                    >
                      <span
                        className="text-[11px] text-[#B8C4D4]"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {key}
                      </span>
                      <span
                        className="text-[11px]"
                        style={{ fontFamily: "'JetBrains Mono', monospace", color: aug.color }}
                      >
                        {val}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  className="w-full py-3 text-sm tracking-[0.15em] transition-colors"
                  style={{
                    background: aug.color,
                    color: "#080A0F",
                    fontFamily: "'Rajdhani', sans-serif",
                    fontWeight: 700,
                  }}
                >
                  [ADD TO BUILD]
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
