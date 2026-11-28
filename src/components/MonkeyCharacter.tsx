import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, RefreshCw, Smile, Heart, User, Sparkle } from 'lucide-react';
import { BANDAR_MESSAGES, BandarMessageItem, getNextBandarMessage } from '../utils/apologyLogic';
import { romanticAudio } from '../utils/romanticAudio';

interface MonkeyCharacterProps {
  onTapBandar?: (message: BandarMessageItem) => void;
}

export const MonkeyCharacter: React.FC<MonkeyCharacterProps> = ({ onTapBandar }) => {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [currentMessage, setCurrentMessage] = useState<BandarMessageItem>(BANDAR_MESSAGES[0]);
  const [tapCount, setTapCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [viewMode, setViewMode] = useState<'real' | 'illustrated'>('real');
  const [blushLevel, setBlushLevel] = useState(false);

  const realPhotoUrl = "/assets/aistudio/WhatsApp_Image_2026-11-28_at_11.19.45_AM-removebg-preview_2b4369f1.png";

  const handleTap = () => {
    setIsAnimating(true);
    setBlushLevel(true);
    setTapCount((prev) => prev + 1);

    const { message, nextIndex } = getNextBandarMessage(currentMessageIndex);
    setCurrentMessageIndex(nextIndex);
    setCurrentMessage(message);

    if (onTapBandar) {
      onTapBandar(message);
    }

    romanticAudio.playPetalPop();

    // Trigger micro heart burst
    confetti({
      particleCount: 18,
      spread: 45,
      origin: { y: 0.6 },
      colors: ['#762E43', '#C6A58A', '#F8F0E7'],
      scalar: 0.9,
    });

    window.setTimeout(() => {
      setIsAnimating(false);
    }, 700);

    window.setTimeout(() => {
      setBlushLevel(false);
    }, 1800);
  };

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center">
      {/* Speech bubble */}
      <div
        className="relative mb-5 w-full max-w-md cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
        onClick={handleTap}
      >
        <div className="glass-card rounded-2xl p-5 shadow-xl border border-[#C6A58A]/45 relative">
          <div className="flex items-center justify-between mb-1.5 border-b border-[#C6A58A]/20 pb-1.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#762E43]">
              <span className="text-base">🐒</span>
              <span>BANDAR SPEAKS</span>
            </div>
            <div className="text-[11px] text-[#C6A58A] font-medium">
              Tap #{tapCount + 1}
            </div>
          </div>

          <p className="font-serif-romantic text-lg md:text-xl font-bold text-[#762E43] leading-snug">
            &ldquo;{currentMessage.text}&rdquo;
          </p>
          <p className="font-handwritten text-[#5C2334] text-base md:text-lg mt-1 italic">
            {currentMessage.subtext}
          </p>

          {/* Pointer tail for speech bubble */}
          <div
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-solid"
            style={{
              borderTop: '12px solid rgba(255, 248, 242, 0.9)',
              borderLeft: '10px solid transparent',
              borderRight: '10px solid transparent',
              filter: 'drop-shadow(0 2px 2px rgba(118,46,67,0.08))',
            }}
          />
        </div>
      </div>

      {/* Avatar Switcher Tabs */}
      <div className="flex items-center gap-2 mb-4 p-1 rounded-full bg-[#E8D5C4]/60 border border-[#C6A58A]/30">
        <button
          onClick={() => setViewMode('real')}
          className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full transition-all ${
            viewMode === 'real'
              ? 'bg-[#762E43] text-[#F8F0E7] shadow-sm'
              : 'text-[#762E43] hover:text-[#4A2833]'
          }`}
        >
          <User className="w-3.5 h-3.5" />
          <span>Real Bandar (Kan Pakad Ke)</span>
        </button>
        <button
          onClick={() => setViewMode('illustrated')}
          className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full transition-all ${
            viewMode === 'illustrated'
              ? 'bg-[#762E43] text-[#F8F0E7] shadow-sm'
              : 'text-[#762E43] hover:text-[#4A2833]'
          }`}
        >
          <span>Cute Monkey 🌸</span>
        </button>
      </div>

      {/* Character Display Stage */}
      <div
        className="relative group cursor-pointer flex justify-center items-center py-2 select-none"
        onClick={handleTap}
      >
        {/* Soft atmospheric halo */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#E8D5C4]/70 via-[#C6A58A]/30 to-transparent rounded-full blur-2xl opacity-60 scale-90 pointer-events-none" />

        {viewMode === 'real' ? (
          /* Real Boyfriend Photo Holding Ears */
          <div
            className={`relative transition-all duration-300 ${
              isAnimating
                ? 'scale-105 -rotate-2'
                : 'hover:scale-[1.03] hover:rotate-1'
            }`}
          >
            {/* Blushing cheeks effect overlay */}
            <div
              className={`absolute top-[44%] left-[28%] w-9 h-5 rounded-full bg-pink-400/50 blur-sm pointer-events-none transition-opacity duration-300 ${
                blushLevel ? 'opacity-90 scale-125' : 'opacity-30'
              }`}
            />
            <div
              className={`absolute top-[44%] right-[28%] w-9 h-5 rounded-full bg-pink-400/50 blur-sm pointer-events-none transition-opacity duration-300 ${
                blushLevel ? 'opacity-90 scale-125' : 'opacity-30'
              }`}
            />

            {/* Sparkles on tap */}
            {isAnimating && (
              <div className="absolute -top-4 -right-4 flex items-center gap-1 text-[#762E43] animate-bounce">
                <Heart className="w-6 h-6 fill-current text-rose-500" />
                <span className="font-handwritten text-lg font-bold">Sorry Nisha!</span>
              </div>
            )}

            <img
              src={realPhotoUrl}
              alt="Your Bandar holding ears in a cute sorry pose for Nisha"
              className="max-h-[380px] w-auto object-contain drop-shadow-[0_20px_25px_rgba(118,46,67,0.25)] rounded-2xl"
              onError={(e) => {
                // If path fails, fallback to illustrated mode seamlessly
                console.warn('Real photo fallback to illustration');
                setViewMode('illustrated');
              }}
            />

            {/* Floating cute badge */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 glass-card rounded-full px-4 py-1.5 shadow-md border border-[#C6A58A]/40 text-xs font-serif-romantic italic text-[#762E43] whitespace-nowrap">
              🙏 Pakka sorry Nisha ji... maan jao na!
            </div>
          </div>
        ) : (
          /* Cute Illustrated Monkey SVG */
          <div
            className={`relative transition-all duration-300 p-4 ${
              isAnimating
                ? 'scale-110 rotate-3'
                : 'hover:scale-105'
            }`}
          >
            <svg
              viewBox="0 0 240 260"
              className="w-56 h-64 drop-shadow-[0_15px_20px_rgba(118,46,67,0.18)]"
              aria-label="Cute baby monkey holding flowers and heart"
            >
              <defs>
                <radialGradient id="monkeyFur" cx="50%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="#A36B4F" />
                  <stop offset="100%" stopColor="#6E412A" />
                </radialGradient>
                <radialGradient id="monkeyFace" cx="50%" cy="45%" r="50%">
                  <stop offset="0%" stopColor="#F9DFCE" />
                  <stop offset="100%" stopColor="#E2BD9E" />
                </radialGradient>
              </defs>

              {/* Ears */}
              <circle cx="48" cy="100" r="32" fill="#6E412A" />
              <circle cx="48" cy="100" r="20" fill="#F9DFCE" />
              <circle cx="192" cy="100" r="32" fill="#6E412A" />
              <circle cx="192" cy="100" r="20" fill="#F9DFCE" />

              {/* Head */}
              <ellipse cx="120" cy="110" rx="68" ry="62" fill="url(#monkeyFur)" />

              {/* Face mask / muzzle */}
              <path
                d="M 75 115 C 75 80, 105 85, 120 100 C 135 85, 165 80, 165 115 C 165 145, 145 158, 120 158 C 95 158, 75 145, 75 115 Z"
                fill="url(#monkeyFace)"
              />

              {/* Eyes */}
              <ellipse cx="102" cy="112" rx="7" ry="11" fill="#2E1C14" />
              <circle cx="100" cy="108" r="3" fill="#FFF" />
              <circle cx="104" cy="116" r="1.5" fill="#FFF" />

              <ellipse cx="138" cy="112" rx="7" ry="11" fill="#2E1C14" />
              <circle cx="136" cy="108" r="3" fill="#FFF" />
              <circle cx="140" cy="116" r="1.5" fill="#FFF" />

              {/* Nose */}
              <ellipse cx="120" cy="128" rx="4.5" ry="3" fill="#6E412A" />

              {/* Gentle sorry smile */}
              <path
                d="M 112 138 Q 120 146 128 138"
                fill="none"
                stroke="#6E412A"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Blush cheeks */}
              <circle cx="88" cy="126" r="8" fill="#F48FB1" opacity={blushLevel ? "0.85" : "0.55"} />
              <circle cx="152" cy="126" r="8" fill="#F48FB1" opacity={blushLevel ? "0.85" : "0.55"} />

              {/* Body */}
              <ellipse cx="120" cy="195" rx="52" ry="48" fill="url(#monkeyFur)" />
              <ellipse cx="120" cy="195" rx="36" ry="34" fill="#F9DFCE" />

              {/* Arms holding heart/bouquet */}
              <path
                d="M 70 185 Q 95 195 110 180"
                fill="none"
                stroke="#6E412A"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                d="M 170 185 Q 145 195 130 180"
                fill="none"
                stroke="#6E412A"
                strokeWidth="14"
                strokeLinecap="round"
              />

              {/* Heart in hands */}
              <path
                d="M 120 178 C 120 170, 110 162, 102 168 C 94 174, 98 186, 120 204 C 142 186, 146 174, 138 168 C 130 162, 120 170, 120 178 Z"
                fill="#762E43"
                stroke="#C6A58A"
                strokeWidth="2"
              />

              {/* Flower bouquet stems & petals */}
              <circle cx="106" cy="158" r="7" fill="#E8D5C4" />
              <circle cx="106" cy="158" r="3.5" fill="#C6A58A" />
              <circle cx="134" cy="158" r="7" fill="#E8D5C4" />
              <circle cx="134" cy="158" r="3.5" fill="#C6A58A" />
            </svg>
          </div>
        )}
      </div>

      {/* Primary Interaction Button */}
      <button
        onClick={handleTap}
        aria-label="Tap your Bandar to hear cute messages"
        className="mt-4 px-6 py-3 rounded-full bg-gradient-to-r from-[#762E43] via-[#8C344E] to-[#762E43] text-[#F8F0E7] font-medium text-sm shadow-lg shadow-[#762E43]/20 hover:shadow-[#762E43]/35 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 border border-[#C6A58A]/50"
      >
        <span>Tap your BANDAR 🐒</span>
        <Sparkles className="w-4 h-4 text-[#C6A58A]" />
      </button>

      <span className="text-[12px] text-[#762E43]/60 mt-2 font-handwritten text-base">
        (Tap him or the speech bubble to hear what else he has to say!)
      </span>
    </div>
  );
};
