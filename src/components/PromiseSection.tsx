import React, { useState } from 'react';
import { Clock, MessageSquare, Ear, Heart, Check, Sparkles, ShieldCheck } from 'lucide-react';
import { PROMISES, PromiseItem, togglePromiseSeal, areAllPromisesSealed } from '../utils/apologyLogic';
import { romanticAudio } from '../utils/romanticAudio';
import confetti from 'canvas-confetti';

interface PromiseSectionProps {
  onScrollToNext: () => void;
}

export const PromiseSection: React.FC<PromiseSectionProps> = ({ onScrollToNext }) => {
  const [sealedIds, setSealedIds] = useState<string[]>([]);

  const handleSealPromise = (id: string) => {
    const next = togglePromiseSeal(sealedIds, id);
    setSealedIds(next);

    romanticAudio.playWaxSealSound();

    if (areAllPromisesSealed(next)) {
      romanticAudio.playHeartChime();
      confetti({
        particleCount: 50,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#762E43', '#C6A58A', '#E8D5C4'],
      });
    }
  };

  const renderIcon = (name: PromiseItem['iconName']) => {
    switch (name) {
      case 'clock':
        return <Clock className="w-6 h-6 text-[#762E43]" />;
      case 'message':
        return <MessageSquare className="w-6 h-6 text-[#762E43]" />;
      case 'ear':
        return <Ear className="w-6 h-6 text-[#762E43]" />;
      case 'heart':
        return <Heart className="w-6 h-6 text-[#762E43] fill-[#762E43]/20" />;
    }
  };

  const allSealed = areAllPromisesSealed(sealedIds);

  return (
    <section id="promises" className="relative py-20 px-4 md:px-6 max-w-5xl mx-auto">
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-[#E8D5C4]/35 via-[#F8F0E7]/60 to-[#762E43]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C6A58A] font-semibold mb-2">
          <span>Sincere Intentions</span>
          <span aria-hidden="true">·</span>
          <span>From Your Bandar</span>
        </div>
        <h2 className="font-serif-romantic text-3xl sm:text-4xl md:text-5xl font-bold text-[#762E43] tracking-tight">
          Things I want to do better, my love ♡
        </h2>
        <p className="font-editorial text-lg sm:text-xl text-[#5C2334] mt-2 max-w-xl mx-auto">
          These are not unrealistic guarantees made in haste—they are genuine commitments from my heart.
        </p>

        {/* Counter Pill */}
        <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-[#C6A58A]/40 text-xs font-medium text-[#762E43]">
          <ShieldCheck className="w-4 h-4 text-[#C6A58A]" />
          <span>
            {sealedIds.length} of {PROMISES.length} promises sealed by you
          </span>
          {allSealed && <span className="font-bold text-emerald-700">· All Sealed! ♡</span>}
        </div>
      </div>

      {/* 4 Glass Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROMISES.map((p) => {
          const isSealed = sealedIds.includes(p.id);
          return (
            <div
              key={p.id}
              className={`glass-card glass-card-hover rounded-3xl p-6 sm:p-8 border transition-all duration-300 relative flex flex-col justify-between ${
                isSealed
                  ? 'border-[#C6A58A] bg-[#FFFDFB] shadow-xl'
                  : 'border-[#C6A58A]/35 hover:border-[#C6A58A]/60'
              }`}
            >
              <div>
                {/* Header row */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E8D5C4]/60 to-[#F8F0E7] border border-[#C6A58A]/40 flex items-center justify-center shadow-sm">
                      {renderIcon(p.iconName)}
                    </div>
                    <span className="font-serif-romantic text-2xl font-bold text-[#C6A58A]/80">
                      {p.number}
                    </span>
                  </div>

                  {/* Wax Seal status badge */}
                  {isSealed ? (
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#762E43] to-[#8C344E] text-[#F8F0E7] text-[11px] font-bold shadow-sm">
                      <Check className="w-3 h-3 stroke-[3]" />
                      <span>SEALED</span>
                    </div>
                  ) : (
                    <span className="text-[11px] text-[#C6A58A] font-medium tracking-wide">
                      UNSEALED
                    </span>
                  )}
                </div>

                {/* Promise Title */}
                <h3 className="font-serif-romantic text-xl sm:text-2xl font-bold text-[#762E43] tracking-tight">
                  {p.title}
                </h3>

                {/* Short Desc */}
                <p className="font-editorial text-base sm:text-lg font-semibold text-[#5C2334] mt-1 italic">
                  &ldquo;{p.shortDesc}&rdquo;
                </p>

                {/* Full commitment details */}
                <p className="text-sm text-[#4A2833]/85 mt-3 leading-relaxed">
                  {p.fullCommitment}
                </p>
              </div>

              {/* Seal Button Action */}
              <div className="mt-6 pt-4 border-t border-[#C6A58A]/25 flex items-center justify-between">
                <button
                  onClick={() => handleSealPromise(p.id)}
                  aria-label={isSealed ? `Unseal ${p.title}` : `Seal ${p.title}`}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all flex items-center gap-2 ${
                    isSealed
                      ? 'bg-[#E8D5C4]/60 text-[#762E43] hover:bg-[#E8D5C4]'
                      : 'bg-[#762E43] text-[#F8F0E7] hover:bg-[#8C344E] shadow-sm hover:scale-105 active:scale-95'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C6A58A]" />
                  <span>{isSealed ? 'Promise Sealed ♡ (Tap to unlock)' : 'Seal this promise with wax ♡'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Transition to Final Surprise */}
      <div className="text-center mt-12">
        <button
          onClick={onScrollToNext}
          className="font-handwritten text-xl text-[#762E43] hover:text-[#5C1F32] transition-colors inline-flex items-center gap-2 underline underline-offset-4 decoration-[#C6A58A]"
        >
          <span>One last thing, my Nisha… ♡</span>
          <span>&darr;</span>
        </button>
      </div>
    </section>
  );
};
