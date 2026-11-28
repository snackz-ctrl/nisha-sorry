import React, { useState } from 'react';
import { Heart, Sparkles, Smile, Flame, ShieldAlert, Award } from 'lucide-react';
import { MonkeyCharacter } from './MonkeyCharacter';
import { getAngerResponse, AngerResponse } from '../utils/apologyLogic';
import { romanticAudio } from '../utils/romanticAudio';

interface BandarCornerProps {
  onScrollToNext: () => void;
}

export const BandarCorner: React.FC<BandarCornerProps> = ({ onScrollToNext }) => {
  const [angerLevel, setAngerLevel] = useState<number>(30); // starts with gentle grumpy listening
  const [angerFeedback, setAngerFeedback] = useState<AngerResponse>(getAngerResponse(30));

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setAngerLevel(val);
    const feedback = getAngerResponse(val);
    setAngerFeedback(feedback);

    if (val === 100) {
      romanticAudio.playHeartChime();
    }
  };

  const handleQuickMood = (val: number) => {
    setAngerLevel(val);
    const feedback = getAngerResponse(val);
    setAngerFeedback(feedback);
    romanticAudio.playPetalPop();
  };

  return (
    <section id="bandar-corner" className="relative py-20 px-4 md:px-6 max-w-4xl mx-auto">
      {/* Playful background blush glow */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-[#E8D5C4]/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-72 h-72 bg-[#762E43]/10 rounded-full blur-2xl pointer-events-none" />

      {/* Header Container */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C6A58A] font-semibold mb-2">
          <span>Official Apology Headquarters</span>
          <span aria-hidden="true">·</span>
          <span>Only For Nisha</span>
        </div>
        <h2 className="font-serif-romantic text-3xl sm:text-4xl md:text-5xl font-bold text-[#762E43] tracking-tight">
          Your favourite BANDAR is here… 🐒
        </h2>
        <p className="font-editorial text-lg sm:text-xl text-[#5C2334] mt-2 max-w-md mx-auto">
          And this BANDAR has something very important to say.
        </p>
      </div>

      {/* Main Glass Card for Bandar */}
      <div className="glass-card rounded-3xl p-6 md:p-10 shadow-2xl border border-[#C6A58A]/45">
        <MonkeyCharacter />

        {/* Interactive "Gussa Cooling Meter" for Nisha */}
        <div className="mt-12 pt-8 border-t border-[#C6A58A]/30">
          <div className="text-center mb-4">
            <span className="text-xs uppercase tracking-wider text-[#C6A58A] font-bold block mb-1">
              Interactive Gussa Meter
            </span>
            <h3 className="font-serif-romantic text-xl sm:text-2xl font-bold text-[#762E43]">
              How angry are you right now, my Nisha?
            </h3>
            <p className="text-xs text-[#5C2334]/80 mt-1">
              Slide to let your Bandar know how much work he needs to do to win back that smile!
            </p>
          </div>

          {/* Quick preset buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-5">
            <button
              onClick={() => handleQuickMood(10)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                angerLevel < 25
                  ? 'bg-[#762E43] text-white shadow-sm'
                  : 'glass-card text-[#762E43] hover:bg-white/60'
              }`}
            >
              😤 Super Angry (10%)
            </button>
            <button
              onClick={() => handleQuickMood(40)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                angerLevel >= 25 && angerLevel < 50
                  ? 'bg-[#762E43] text-white shadow-sm'
                  : 'glass-card text-[#762E43] hover:bg-white/60'
              }`}
            >
              😒 Pouting (40%)
            </button>
            <button
              onClick={() => handleQuickMood(70)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                angerLevel >= 50 && angerLevel < 85
                  ? 'bg-[#762E43] text-white shadow-sm'
                  : 'glass-card text-[#762E43] hover:bg-white/60'
              }`}
            >
              🥺 Softening (70%)
            </button>
            <button
              onClick={() => handleQuickMood(100)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                angerLevel >= 85
                  ? 'bg-[#762E43] text-white shadow-sm'
                  : 'glass-card text-[#762E43] hover:bg-white/60'
              }`}
            >
              🥰 100% Melted!
            </button>
          </div>

          {/* Range Slider Container */}
          <div className="max-w-md mx-auto px-2">
            <div className="flex justify-between text-xs text-[#762E43] font-medium mb-1">
              <span>0% (Fuming 🔥)</span>
              <span className="font-bold text-sm">{angerLevel}%</span>
              <span>100% (Smiling ♡)</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={angerLevel}
              onChange={handleSliderChange}
              aria-label="Gussa meter adjustment"
              className="w-full h-2.5 bg-gradient-to-r from-rose-300 via-[#C6A58A] to-[#762E43] rounded-lg appearance-none cursor-pointer accent-[#762E43]"
            />
          </div>

          {/* Dynamic feedback card */}
          <div className="mt-6 max-w-md mx-auto glass-card rounded-2xl p-4 border border-[#C6A58A]/35 text-center transition-all duration-300">
            <div className="text-2xl mb-1">{angerFeedback.emoji}</div>
            <div className="font-serif-romantic text-base font-bold text-[#762E43]">
              {angerFeedback.title}
            </div>
            <p className="font-editorial text-sm sm:text-base text-[#4A2833] mt-1.5 leading-snug">
              &ldquo;{angerFeedback.message}&rdquo;
            </p>
            <div className="mt-2 text-[11px] text-[#C6A58A] font-medium italic">
              Bandar posture: {angerFeedback.monkeyExpression}
            </div>
          </div>
        </div>
      </div>

      {/* Transition to Memories & Promises */}
      <div className="text-center mt-10">
        <button
          onClick={onScrollToNext}
          className="font-handwritten text-xl text-[#762E43] hover:text-[#5C1F32] transition-colors inline-flex items-center gap-2 underline underline-offset-4 decoration-[#C6A58A]"
        >
          <span>See our little moments & promises to you ♡</span>
          <span>&darr;</span>
        </button>
      </div>
    </section>
  );
};
