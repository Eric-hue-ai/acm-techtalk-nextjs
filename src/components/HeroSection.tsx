import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import FadeIn from "./FadeIn";

export default function HeroSection() {
  return (
    <section id="hero" className="relative pt-[140px] pb-[80px] min-h-[80vh] flex items-center justify-center text-center overflow-hidden">
      {/* Ambient Glow */}
      <div className="hero-glow"></div>
      
      <FadeIn>
        <div className="max-w-3xl mx-auto px-6 z-10">
        <p className="text-xl md:text-2xl font-semibold text-[var(--color-primary)] uppercase tracking-widest mb-4">
          The Future of Technology, Today.
        </p>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-8 text-[var(--foreground)]">
          ACM TechTalk <span className="text-gradient">2026</span>
        </h1>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-12 mb-10 text-lg text-[var(--text-muted)] font-medium">
          <div className="flex items-center gap-2">
            <Calendar size={24} className="text-[var(--color-primary)]" />
            <span>October 15-16, 2026</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={24} className="text-[var(--color-primary)]" />
            <span>AJCE Main Auditorium</span>
          </div>
        </div>
        
        <a 
          href="#register" 
          className="inline-block px-10 py-4 bg-[var(--color-primary)] text-white text-lg font-bold rounded-lg transition-all duration-300 hover:bg-[var(--color-primary-hover)] hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/30"
        >
          Register Now
        </a>
        </div>
      </FadeIn>
    </section>
  );
}
