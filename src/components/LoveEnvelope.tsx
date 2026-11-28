import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { romanticAudio } from '../utils/romanticAudio';
import { Heart, Sparkles } from 'lucide-react';

interface LoveEnvelopeProps {
  onOpenComplete: () => void;
  isOpen: boolean;
  onTriggerOpen: () => void;
}

export const LoveEnvelope: React.FC<LoveEnvelopeProps> = ({
  onOpenComplete,
  isOpen,
  onTriggerOpen,
}) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpen || isOpening) return;
    setIsOpening(true);
    onTriggerOpen();

    // Trigger sweet acoustic chimes
    romanticAudio.playHeartChime();

    // Confetti burst with heart colors (burgundy, blush, gold, soft pink)
    confetti({
      particleCount: 55,
      spread: 70,
      origin: { y: 0.65 },
      colors: ['#762E43', '#E8D5C4', '#C6A58A', '#F8F0E7', '#D67E94'],
      shapes: ['circle'],
      scalar: 1.2,
    });

    window.setTimeout(() => {
      onOpenComplete();
    }, 1200);
  };

  return (
    <div className="relative mx-auto my-6 w-full max-w-sm cursor-pointer select-none" onClick={handleOpen}>
      {/* Glow halo */}
      <div className="absolute -inset-4 bg-gradient-to-r from-[#E8D5C4]/60 via-[#C6A58A]/30 to-[#762E43]/15 rounded-3xl blur-xl opacity-75 animate-gentle-pulse" />

      {/* Envelope Body Container */}
      <div className="relative mt-12 h-64 w-full rounded-2xl bg-[#EFE4D8] border border-[#C6A58A]/50 shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
        {/* Envelope Interior Lining (Deep Burgundy & Satin pattern) */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden bg-gradient-to-br from-[#762E43] via-[#5C1F32] to-[#401221] opacity-95">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#C6A58A_1px,transparent_1px)] [background-size:16px_16px]" />
        </div>

        {/* Emerging Letter Inside */}
        <div
          className={`absolute left-4 right-4 bg-[#FFFBF7] rounded-xl p-4 sm:p-5 shadow-lg border border-[#C6A58A]/35 transition-all duration-1000 ease-out z-20 ${
            isOpen || isOpening
              ? '-translate-y-16 shadow-2xl opacity-100'
              : 'translate-y-6 opacity-75'
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#C6A58A]/25 pb-1.5 mb-2.5">
            <span className="text-[11px] uppercase tracking-wider text-[#C6A58A] font-medium">To My Sweetest Girl</span>
            <Heart className="w-3.5 h-3.5 text-[#762E43] fill-current" />
          </div>
          <p className="font-serif-romantic text-[#762E43] text-sm italic font-semibold">
            &ldquo;My dearest Nisha...&rdquo;
          </p>
          <p className="font-handwritten text-[#4A2833] text-lg leading-tight mt-1">
            Someone misses your laughter more than words can say.
          </p>
          <div className="mt-2.5 flex justify-end">
            <span className="font-handwritten text-[#762E43] text-sm font-bold">
              Your BANDAR ♡
            </span>
          </div>
        </div>

        {/* Envelope Lower Fold Front Triangles */}
        <div className="absolute inset-x-0 bottom-0 z-30 pointer-events-none rounded-b-2xl overflow-hidden">
          {/* Left triangle flap */}
          <div
            className="absolute bottom-0 left-0 w-0 h-0 border-solid"
            style={{
              borderLeft: '170px solid #F4E8DC',
              borderTop: '120px solid transparent',
              filter: 'drop-shadow(2px -2px 4px rgba(118,46,67,0.06))',
            }}
          />
          {/* Right triangle flap */}
          <div
            className="absolute bottom-0 right-0 w-0 h-0 border-solid"
            style={{
              borderRight: '170px solid #EADBCC',
              borderTop: '120px solid transparent',
              filter: 'drop-shadow(-2px -2px 4px rgba(118,46,67,0.06))',
            }}
          />
          {/* Bottom trapezoid base */}
          <div
            className="relative mx-auto w-0 h-0 border-solid"
            style={{
              borderBottom: '135px solid #EFE4D8',
              borderLeft: '185px solid transparent',
              borderRight: '185px solid transparent',
            }}
          />
        </div>

        {/* Top Triangular Flap with 3D open transition */}
        <div
          className={`absolute inset-x-0 top-0 origin-top transition-transform duration-700 z-30 pointer-events-none ${
            isOpen || isOpening ? '-rotate-180 opacity-40' : 'rotate-0'
          }`}
          style={{
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="mx-auto w-0 h-0 border-solid"
            style={{
              borderTop: '135px solid #E2D1C1',
              borderLeft: '185px solid transparent',
              borderRight: '185px solid transparent',
              filter: 'drop-shadow(0 4px 6px rgba(118,46,67,0.12))',
            }}
          />
        </div>

        {/* Champagne Gold Ribbon horizontal & vertical */}
        <div
          className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-4 bg-gradient-to-r from-[#D8BA9F] via-[#C6A58A] to-[#D8BA9F] opacity-90 z-30 transition-opacity duration-500 shadow-sm ${
            isOpen || isOpening ? 'opacity-0' : 'opacity-90'
          }`}
        />

        {/* Embossed Wax Seal Button */}
        <div
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-40 transition-all duration-500 ${
            isOpen || isOpening ? 'scale-0 opacity-0' : 'scale-100 opacity-100 hover:scale-110 active:scale-95'
          }`}
        >
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#8C344E] via-[#762E43] to-[#551A2B] shadow-xl border-2 border-[#C6A58A]">
            {/* Wax scalloped edge effect */}
            <div className="absolute -inset-1 rounded-full border border-[#C6A58A]/60 opacity-60 animate-ping pointer-events-none" />
            <div className="text-center">
              <span className="font-serif-romantic text-xs font-bold text-[#F8F0E7] tracking-wider block">
                N ♡ B
              </span>
              <span className="text-[9px] uppercase tracking-tighter text-[#C6A58A] block -mt-0.5">
                TAP
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating helper note */}
      <div className="mt-4 text-center">
        <span className="inline-flex items-center gap-1.5 text-xs text-[#762E43]/75 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-[#C6A58A]" />
          {isOpen ? 'Letter unfolded with love' : 'Tap the wax seal or button below to open'}
        </span>
      </div>
    </div>
  );
};
