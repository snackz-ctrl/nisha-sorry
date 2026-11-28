import React, { useState } from 'react';
import { Heart, ArrowUp, Sparkles } from 'lucide-react';
import { romanticAudio } from '../utils/romanticAudio';
import confetti from 'canvas-confetti';

interface FooterProps {
  onBackToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBackToTop }) => {
  const [showSecretMessage, setShowSecretMessage] = useState(false);

  const handleSecretHeartClick = () => {
    setShowSecretMessage(true);
    romanticAudio.playHeartChime();

    confetti({
      particleCount: 25,
      spread: 50,
      origin: { y: 0.9 },
      colors: ['#762E43', '#C6A58A', '#F8F0E7'],
      scalar: 0.8,
    });
  };

  return (
    <footer className="relative py-12 px-4 border-t border-[#C6A58A]/30 text-center bg-[#F8F0E7]/60 backdrop-blur-md">
      <div className="max-w-md mx-auto space-y-4">
        {/* Secret Message Popup / Banner if triggered */}
        {showSecretMessage && (
          <div className="glass-card rounded-2xl p-4 border border-[#C6A58A]/50 animate-fadeIn mb-4 text-[#762E43] shadow-lg">
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#C6A58A] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>A Whisper Just For You</span>
            </div>
            <p className="font-handwritten text-xl font-bold text-[#762E43]">
              &ldquo;P.S. Your BANDAR loves you more than he can explain.&rdquo;
            </p>
          </div>
        )}

        {/* Final Sign-off from PRD */}
        <div>
          <p className="text-xs uppercase tracking-widest text-[#C6A58A] font-semibold mb-1">
            Made with all my love,
          </p>
          <div className="flex items-center justify-center gap-1.5">
            <span className="font-handwritten text-3xl font-bold text-[#762E43]">
              Your BANDAR 🐒
            </span>
            {/* Secret tiny heart button */}
            <button
              onClick={handleSecretHeartClick}
              title="A secret little heart..."
              aria-label="Reveal secret message"
              className="p-1 rounded-full hover:scale-125 transition-transform text-[#762E43] active:scale-95 cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-current text-rose-500 animate-gentle-pulse" />
            </button>
          </div>
          <p className="text-xs text-[#5C2334]/60 font-serif-romantic italic mt-1">
            Dedicated entirely to Nisha ♡
          </p>
        </div>

        {/* Back to top button */}
        <div className="pt-2">
          <button
            onClick={onBackToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1.5 text-xs text-[#762E43]/80 hover:text-[#762E43] font-medium transition-colors hover:underline underline-offset-4 decoration-[#C6A58A]"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to the beginning ♡</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
