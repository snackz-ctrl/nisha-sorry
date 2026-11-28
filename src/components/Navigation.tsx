import React from 'react';
import { Heart } from 'lucide-react';
import { AudioControl } from './AudioControl';

interface NavigationProps {
  onOpenHeart: () => void;
  hasStartedMusic: boolean;
  onStartMusic: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  onOpenHeart,
  hasStartedMusic,
  onStartMusic,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full bg-[#F8F0E7]/90 backdrop-blur-md border-b border-[#C6A58A]/30 transition-all">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 py-3">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#hero"
          className="text-base sm:text-lg font-bold font-serif-romantic tracking-tight text-[#762E43] whitespace-nowrap shrink-0 flex items-center gap-1.5"
        >
          <span>For Nisha</span>
          <Heart className="w-3.5 sm:w-4 h-3.5 sm:h-4 fill-[#762E43] text-[#762E43]" />
        </a>

        {/* Zone 2: 4–5 clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#762E43]/80">
          <a
            href="#apology-letter"
            className="hover:text-[#762E43] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-[#C6A58A]"
          >
            The Letter
          </a>
          <a
            href="#bandar-corner"
            className="hover:text-[#762E43] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-[#C6A58A]"
          >
            Bandar Corner
          </a>
          <a
            href="#memories"
            className="hover:text-[#762E43] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-[#C6A58A]"
          >
            Our Moments
          </a>
          <a
            href="#promises"
            className="hover:text-[#762E43] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-[#C6A58A]"
          >
            My Promises
          </a>
          <a
            href="#final-surprise"
            className="hover:text-[#762E43] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-[#C6A58A]"
          >
            Final Love
          </a>
        </nav>

        {/* Zone 3: 1 primary action + inline audio control with zero overlap */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <AudioControl
            inline
            hasStarted={hasStartedMusic}
            onStartClick={onStartMusic}
          />
          <button
            onClick={onOpenHeart}
            className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-semibold text-[#F8F0E7] bg-gradient-to-r from-[#762E43] to-[#8C344E] rounded-full hover:shadow-md hover:scale-105 active:scale-95 transition-all whitespace-nowrap shrink-0 border border-[#C6A58A]/50"
          >
            Open Heart ♡
          </button>
        </div>
      </div>
    </header>
  );
};
