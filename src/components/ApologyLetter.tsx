import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { romanticAudio } from '../utils/romanticAudio';

interface ApologyLetterProps {
  onScrollToNext: () => void;
}

export const ApologyLetter: React.FC<ApologyLetterProps> = ({ onScrollToNext }) => {
  const [revealKey, setRevealKey] = useState(0);
  const [isReadingAgain, setIsReadingAgain] = useState(false);

  const handleReadAgain = () => {
    setIsReadingAgain(true);
    setRevealKey((k) => k + 1);
    romanticAudio.playHeartChime();

    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.5 },
      colors: ['#762E43', '#E8D5C4', '#C6A58A'],
    });

    window.setTimeout(() => {
      setIsReadingAgain(false);
    }, 800);
  };

  const paragraphs = [
    {
      text: "I know you've been upset with me, and honestly, I understand why.",
      delay: "delay-100",
    },
    {
      text: "I got so caught up in my work that I couldn't give you the time and attention you deserved. I know that not being able to talk to me properly must have made you feel ignored, and I'm genuinely sorry for making you feel that way.",
      delay: "delay-300",
    },
    {
      text: "You are not someone I want to keep waiting for. You are someone I want to make time for, someone whose little stories I want to listen to, whose day I want to know about, and whose smile means so much to me.",
      delay: "delay-500",
    },
    {
      text: "I never want my busy days to make you question your place in my life.",
      delay: "delay-700",
      highlight: true,
    },
    {
      text: "I'm sorry, my love. Not just because you're upset, but because I know I could have done better.",
      delay: "delay-900",
    },
    {
      text: "You deserve my time, my attention, my affection, and all the little moments that make you feel loved.",
      delay: "delay-1000",
    },
  ];

  return (
    <section id="apology-letter" className="relative py-20 px-4 md:px-6 max-w-3xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-[#E8D5C4]/40 via-[#F8F0E7]/60 to-[#762E43]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Letter Card - Luxury Glassmorphic Parchment */}
      <div
        key={revealKey}
        className="relative z-10 glass-card rounded-3xl p-6 sm:p-10 md:p-14 shadow-2xl border border-[#C6A58A]/45 transition-all duration-700"
      >
        {/* Top Gold Foil Wax Seal Accent */}
        <div className="flex justify-between items-center border-b border-[#C6A58A]/30 pb-4 mb-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#762E43]/70 font-medium">
            <Heart className="w-3.5 h-3.5 fill-[#762E43] text-[#762E43]" />
            <span>A Heartfelt Apology</span>
          </div>
          <div className="text-xs font-serif-romantic italic text-[#C6A58A]">
            Written with sincere remorse
          </div>
        </div>

        {/* Salutation */}
        <div className="mb-6">
          <h2 className="font-serif-romantic text-2xl sm:text-3xl md:text-4xl font-bold text-[#762E43] tracking-tight">
            My sweetest Nisha,
          </h2>
          <div className="w-16 h-0.5 bg-[#C6A58A] mt-2 rounded-full" />
        </div>

        {/* Letter Body with Gentle Reading Spacing */}
        <div className="space-y-5 font-editorial text-lg sm:text-xl text-[#3D1A25] leading-relaxed">
          {paragraphs.map((p, idx) => (
            <p
              key={idx}
              className={`transition-all duration-700 ease-out animate-fadeIn ${p.delay} ${
                p.highlight
                  ? 'font-medium text-[#762E43] bg-[#E8D5C4]/30 p-3 rounded-xl border-l-2 border-[#762E43]'
                  : ''
              }`}
            >
              {p.text}
            </p>
          ))}

          {/* Deep affection closing */}
          <p className="font-serif-romantic text-xl sm:text-2xl font-bold text-[#762E43] pt-4 animate-fadeIn delay-1000">
            I love you so much, Nisha.
          </p>
        </div>

        {/* Signature & BANDAR Mark */}
        <div className="mt-8 pt-6 border-t border-[#C6A58A]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="block text-xs uppercase tracking-wider text-[#C6A58A]">Always yours,</span>
            <span className="font-handwritten text-3xl sm:text-4xl font-bold text-[#762E43]">
              Your very sorry BANDAR ♡
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleReadAgain}
              disabled={isReadingAgain}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full glass-card hover:bg-white/80 text-xs font-medium text-[#762E43] border border-[#C6A58A]/50 transition-all hover:scale-105 active:scale-95 shadow-sm"
              aria-label="Read it again slowly"
            >
              <RotateCcw className={`w-3.5 h-3.5 text-[#C6A58A] ${isReadingAgain ? 'animate-spin' : ''}`} />
              <span>Read it again, slowly ♡</span>
            </button>
          </div>
        </div>

        {/* Animated Heart at the End */}
        <div className="mt-8 flex justify-center">
          <div className="relative flex items-center justify-center">
            <Heart className="w-8 h-8 text-[#762E43] fill-current animate-gentle-pulse" />
            <Sparkles className="absolute -top-1 -right-2 w-4 h-4 text-[#C6A58A] animate-ping" />
          </div>
        </div>
      </div>

      {/* Transition prompt to Bandar section */}
      <div className="text-center mt-8">
        <button
          onClick={onScrollToNext}
          className="font-handwritten text-xl text-[#762E43] hover:text-[#5C1F32] transition-colors inline-flex items-center gap-2 underline underline-offset-4 decoration-[#C6A58A]"
        >
          <span>Now come see what your Bandar has to say 🐒</span>
          <span>&darr;</span>
        </button>
      </div>
    </section>
  );
};
