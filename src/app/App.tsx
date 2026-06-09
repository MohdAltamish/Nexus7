import React from "react";
import { NavBar } from "./components/NavBar";
import { HeroSection } from "./components/HeroSection";
import { MarqueeTicker } from "./components/MarqueeTicker";
import { SystemsSection } from "./components/SystemsSection";
import { StatsSection } from "./components/StatsSection";
import { AugmentSelector } from "./components/AugmentSelector";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { WaitlistSection } from "./components/WaitlistSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="bg-[#080A0F] min-h-screen" style={{ fontFamily: "'Inter', sans-serif" }}>
      <NavBar />
      <HeroSection />
      <MarqueeTicker />
      <SystemsSection />
      <StatsSection />
      <AugmentSelector />
      <TestimonialsSection />
      <WaitlistSection />
      <Footer />
    </div>
  );
}
