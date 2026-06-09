import React, { useState } from "react";

export function WaitlistSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section id="waitlist" className="relative bg-[#080A0F] py-36 overflow-hidden">
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,212,255,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Concentric rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        {[200, 350, 500, 650].map((r) => (
          <div
            key={r}
            className="absolute border border-[#00D4FF]/[0.05] rounded-full"
            style={{ width: r, height: r }}
          />
        ))}
      </div>

      {/* Corner brackets */}
      <div className="absolute top-8 left-8 w-10 h-10 border-t-2 border-l-2 border-[#00D4FF]/60" />
      <div className="absolute top-8 right-8 w-10 h-10 border-t-2 border-r-2 border-[#00D4FF]/60" />
      <div className="absolute bottom-8 left-8 w-10 h-10 border-b-2 border-l-2 border-[#00D4FF]/60" />
      <div className="absolute bottom-8 right-8 w-10 h-10 border-b-2 border-r-2 border-[#00D4FF]/60" />

      <div className="max-w-[640px] mx-auto px-6 relative z-10 text-center">
        {/* Alert tag */}
        <div className="inline-flex items-center gap-2 border border-[#FF2D55]/40 bg-[#FF2D55]/10 px-4 py-2 mb-8">
          <span className="text-[#FF2D55] text-xs" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            ⚠ ENROLLMENT WINDOW OPEN — LIMITED ALLOCATION
          </span>
        </div>

        <h2
          className="text-[#E8EDF5] uppercase mb-4"
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(24px, 4vw, 42px)",
            letterSpacing: "0.05em",
          }}
        >
          INITIALIZE YOUR<br />AUGMENTATION
        </h2>

        <p
          className="text-[#B8C4D4] mb-10"
          style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", lineHeight: 1.7 }}
        >
          Registration closes when capacity fills.<br />
          <span className="text-[#00D4FF]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            247 SLOTS REMAINING
          </span>
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-6">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ENTER NEURAL ID (EMAIL)"
              required
              className="flex-1 bg-transparent border border-[#1A1F2E] px-4 py-3 text-[#E8EDF5] outline-none focus:border-[#00D4FF] transition-colors placeholder:text-[#B8C4D4]/50"
              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "13px" }}
            />
            <button
              type="submit"
              className="bg-[#00D4FF] text-[#080A0F] px-6 py-3 text-sm tracking-[0.15em] hover:bg-[#00BFEE] transition-colors whitespace-nowrap cursor-pointer"
              style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}
            >
              [SUBMIT REQUEST]
            </button>
          </form>
        ) : (
          <div className="border border-[#00FF88]/40 bg-[#00FF88]/10 px-6 py-4 mb-6">
            <span className="text-[#00FF88] text-sm" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              ◈ REQUEST RECEIVED — NEURAL ID LOGGED — STANDBY FOR ALLOCATION
            </span>
          </div>
        )}

        <p
          className="text-[#B8C4D4] text-[11px] tracking-[0.1em]"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          ENCRYPTED • GDPR COMPLIANT • NO SPAM PROTOCOL ACTIVE
        </p>
      </div>
    </section>
  );
}
