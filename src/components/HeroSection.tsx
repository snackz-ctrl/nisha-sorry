import React from 'react';
import { Heart, ChevronDown } from 'lucide-react';
import { LoveEnvelope } from './LoveEnvelope';

interface HeroSectionProps {
  envelopeOpen: boolean;
  onOpenEnvelope: () => void;
  onScrollToLetter: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  envelopeOpen,
  onOpenEnvelope,
  onScrollToLetter,
}) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-16 md:py-24 text-center overflow-hidden"
    >
      {/* Cinematic ambient background glow and floral shadows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-gradient-to-tr from-[#E8D5C4]/70 via-[#C6A58A]/30 to-[#762E43]/15 rounded-full blur-3xl pointer-events-none opacity-80" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#762E43]/10 rounded-full blur-2xl pointer-events-none" />

      {/* Main Glassmorphic Showcase Card */}
      <div className="relative z-20 w-full max-w-2xl mx-auto glass-card rounded-3xl p-6 md:p-10 shadow-2xl border border-[#C6A58A]/40">
        {/* Subtle decorative header kicker */}
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#C6A58A] font-semibold mb-3">
          <span>A Letter From The Heart</span>
          <span aria-hidden="true">·</span>
          <span>Only For Nisha</span>
        </div>

        {/* Personalized Heading */}
        <h1 className="font-serif-romantic text-3xl sm:text-4xl md:text-5xl font-bold text-[#762E43] tracking-tight leading-tight">
          Hey, my Nisha…
        </h1>

        <p className="font-editorial text-lg sm:text-xl md:text-2xl text-[#5C2334] mt-3 font-normal max-w-lg mx-auto leading-relaxed">
          Someone has a very important little apology for you.
        </p>

        {/* Interactive Love Envelope */}
        <div className="my-4">
          <LoveEnvelope
            isOpen={envelopeOpen}
            onTriggerOpen={onOpenEnvelope}
            onOpenComplete={onScrollToLetter}
          />
        </div>

        {/* Primary CTA button */}
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onOpenEnvelope}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#762E43] via-[#8C344E] to-[#762E43] text-[#F8F0E7] font-medium text-base shadow-xl shadow-[#762E43]/25 hover:shadow-[#762E43]/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 border border-[#C6A58A]/50 group"
          >
            <span>Open my heart ♡</span>
            <Heart className="w-4 h-4 fill-current text-rose-300 group-hover:scale-125 transition-transform" />
          </button>
        </div>
      </div>

      {/* Downward indicator */}
      <button
        onClick={onScrollToLetter}
        aria-label="Scroll down to the letter"
        className="relative z-20 mt-10 flex flex-col items-center text-[#762E43]/70 hover:text-[#762E43] transition-colors cursor-pointer group"
      >
        <span className="font-handwritten text-lg mb-1 group-hover:translate-y-0.5 transition-transform">
          Scroll down to read slowly
        </span>
        <ChevronDown className="w-5 h-5 animate-bounce text-[#C6A58A]" />
      </button>
    </section>
  );
};
