import React from "react";

export function Footer() {
  return (
    <footer className="bg-[#0D1117] border-t border-[#1A1F2E]">
      <div className="max-w-[1280px] mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Col 1 */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 32 32" width="24" height="24">
              <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" fill="none" stroke="#00D4FF" strokeWidth="1.5" />
              <circle cx="16" cy="16" r="4" fill="#00D4FF" opacity="0.8" />
            </svg>
            <span
              className="text-[#E8EDF5] tracking-[0.2em] text-sm"
              style={{ fontFamily: "'Orbitron', sans-serif", fontWeight: 700 }}
            >
              NEXUS-7
            </span>
          </div>
          <p
            className="text-[#B8C4D4] text-sm"
            style={{ fontFamily: "'Inter', sans-serif", lineHeight: 1.7 }}
          >
            Post-human precision. The boundary was always an invitation.
          </p>
          {/* Social icons */}
          <div className="flex gap-3 mt-2">
            {["X", "IN", "GH", "YT"].map((s) => (
              <div
                key={s}
                className="w-8 h-8 border border-[#1A1F2E] flex items-center justify-center hover:border-[#00D4FF] hover:text-[#00D4FF] transition-colors cursor-pointer text-[#B8C4D4]"
              >
                <span className="text-[10px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {s}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Col 2 */}
        <div>
          <h4
            className="text-[#E8EDF5] text-xs tracking-[0.25em] mb-5"
            style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}
          >
            SYSTEMS
          </h4>
          <ul className="flex flex-col gap-3">
            {["Neural Sync", "Optical Array", "Exoskeleton", "Bio-Regulator", "Threat Analysis", "Remote Ops"].map((l) => (
              <li key={l}>
                <a
                  href="#"
                  className="text-[#B8C4D4] hover:text-[#00D4FF] transition-colors text-sm"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 */}
        <div>
          <h4
            className="text-[#E8EDF5] text-xs tracking-[0.25em] mb-5"
            style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}
          >
            PROTOCOL
          </h4>
          <ul className="flex flex-col gap-3">
            {["Privacy Policy", "Terms of Service", "Safety Standards", "Clinical Trials", "Regulatory Filing", "GDPR"].map((l) => (
              <li key={l}>
                <a
                  href="#"
                  className="text-[#B8C4D4] hover:text-[#00D4FF] transition-colors text-sm"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4 */}
        <div>
          <h4
            className="text-[#E8EDF5] text-xs tracking-[0.25em] mb-5"
            style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}
          >
            CONNECT
          </h4>
          <ul className="flex flex-col gap-3">
            {[
              "ops@nexus-7.corp",
              "+1.800.NX7.CORP",
              "NODE: SECTOR-4-ALPHA",
              "ENCRYPTION: AES-512",
            ].map((l) => (
              <li key={l}>
                <span
                  className="text-[#B8C4D4] text-[12px]"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {l}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#1A1F2E]">
        <div className="max-w-[1280px] mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span
            className="text-[#B8C4D4] text-[11px] tracking-[0.1em]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            ©2026 NEXUS-7 CORP. ALL AUGMENTATION RIGHTS RESERVED.
          </span>
          <span
            className="text-[11px] tracking-[0.1em] text-[#00FF88]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            BUILD v4.2.1 / RUNTIME STABLE / ◈ ALL SYSTEMS NOMINAL
          </span>
        </div>
      </div>
    </footer>
  );
}
