import React, { useState } from 'react';
import { Heart, Sparkles, Image as ImageIcon, MessageCircleHeart } from 'lucide-react';
import { romanticAudio } from '../utils/romanticAudio';

interface MemoryCard {
  id: string;
  tag: string;
  frontTitle: string;
  frontSubtitle: string;
  backNote: string;
  emoji: string;
  accentColor: string;
}

const MEMORIES: MemoryCard[] = [
  {
    id: 'mem-1',
    tag: 'Little Things',
    frontTitle: 'Your Laugh When I Do Something Silly',
    frontSubtitle: 'The most infectious sound in the universe.',
    backNote: 'Whenever work gets overwhelming, thinking of the way your eyes crinkle when you laugh is the one thing that instantly brings peace to my heart.',
    emoji: '✨',
    accentColor: '#762E43',
  },
  {
    id: 'mem-2',
    tag: 'Late Nights',
    frontTitle: 'Our 2 AM Talks That I Missed',
    frontSubtitle: 'Talking about everything and nothing at all.',
    backNote: 'Those late night hours where we talk about random food, our future dreams, and silly childhood stories. I promise to never take those quiet moments for granted.',
    emoji: '🌙',
    accentColor: '#C6A58A',
  },
  {
    id: 'mem-3',
    tag: 'Cute Habit',
    frontTitle: 'Your Sweet Little Pout',
    frontSubtitle: 'The one that tells me you need attention right now.',
    backNote: 'You should never have to ask for my attention, my Nisha. You have my heart completely, and you deserve to feel celebrated every single minute.',
    emoji: '🥺',
    accentColor: '#762E43',
  },
  {
    id: 'mem-4',
    tag: 'Irreplaceable',
    frontTitle: 'How You Always Look Out For Me',
    frontSubtitle: 'Even when I am being a clumsy Bandar.',
    backNote: 'You remind me to eat, you check if I slept well, and you care so purely. You are the gentlest soul I know, and hurting your feelings made me so sad.',
    emoji: '🤍',
    accentColor: '#C6A58A',
  },
];

interface OurMemoriesProps {
  onScrollToNext: () => void;
}

export const OurMemories: React.FC<OurMemoriesProps> = ({ onScrollToNext }) => {
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
    romanticAudio.playPetalPop();
  };

  return (
    <section id="memories" className="relative py-20 px-4 md:px-6 max-w-5xl mx-auto">
      {/* Background glow */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-[#E8D5C4]/40 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C6A58A] font-semibold mb-2">
          <span>Remembering What Matters</span>
          <span aria-hidden="true">·</span>
          <span>My Nisha</span>
        </div>
        <h2 className="font-serif-romantic text-3xl sm:text-4xl md:text-5xl font-bold text-[#762E43] tracking-tight">
          Our Little Moments ♡
        </h2>
        <p className="font-editorial text-lg sm:text-xl text-[#5C2334] mt-2 max-w-lg mx-auto">
          The memories that remind me why making time for you is the easiest choice in the world.
        </p>
        <span className="text-xs text-[#C6A58A] font-handwritten text-base mt-1 block">
          (Tap any card to reveal a secret note from your Bandar)
        </span>
      </div>

      {/* Memory Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {MEMORIES.map((m, idx) => {
          const isFlipped = !!flippedCards[m.id];
          return (
            <div
              key={m.id}
              onClick={() => toggleFlip(m.id)}
              className="cursor-pointer group perspective-1000 min-h-[320px]"
            >
              <div
                className={`w-full h-full glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between border border-[#C6A58A]/35 transition-all duration-500 relative overflow-hidden ${
                  isFlipped ? 'bg-[#FFFBF7]' : ''
                }`}
              >
                {/* Champagne gold pin at top */}
                <div className="flex justify-center -mt-2 mb-3">
                  <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-[#A68368] via-[#C6A58A] to-[#E5CCA9] shadow-md border border-white/60 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/70" />
                  </div>
                </div>

                {!isFlipped ? (
                  /* Front side */
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#C6A58A] font-medium mb-3">
                        <span className="uppercase tracking-wider text-[10px] bg-[#E8D5C4]/40 px-2 py-0.5 rounded-full">
                          {m.tag}
                        </span>
                        <span>{m.emoji}</span>
                      </div>
                      <h3 className="font-serif-romantic text-lg sm:text-xl font-bold text-[#762E43] leading-snug">
                        {m.frontTitle}
                      </h3>
                      <p className="font-editorial text-sm text-[#5C2334] mt-2 leading-relaxed">
                        {m.frontSubtitle}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#C6A58A]/20 flex items-center justify-between text-xs text-[#762E43]/70">
                      <span className="font-handwritten text-sm">Flip card ♡</span>
                      <MessageCircleHeart className="w-4 h-4 text-[#C6A58A] group-hover:scale-110 transition-transform" />
                    </div>
                  </div>
                ) : (
                  /* Back side (Secret Note) */
                  <div className="flex-1 flex flex-col justify-between animate-fadeIn">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#762E43] font-semibold mb-2">
                        <span className="font-serif-romantic italic">Bandar Note #{idx + 1}</span>
                        <Heart className="w-3.5 h-3.5 fill-[#762E43] text-[#762E43]" />
                      </div>
                      <p className="font-handwritten text-[#3D1A25] text-lg sm:text-xl leading-relaxed pt-1">
                        &ldquo;{m.backNote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#C6A58A]/20 text-right">
                      <span className="text-[11px] text-[#C6A58A] font-medium">
                        Tap again to flip back
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Transition to Promises */}
      <div className="text-center mt-12">
        <button
          onClick={onScrollToNext}
          className="font-handwritten text-xl text-[#762E43] hover:text-[#5C1F32] transition-colors inline-flex items-center gap-2 underline underline-offset-4 decoration-[#C6A58A]"
        >
          <span>Read my little promises to you ♡</span>
          <span>&darr;</span>
        </button>
      </div>
    </section>
  );
};
