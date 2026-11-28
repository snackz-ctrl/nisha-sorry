import React, { useState } from 'react';
import { Heart, Sparkles, Send, Copy, Check, MessageCircle, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  ResponseChoice,
  getResponseFeedback,
  ResponseFeedback,
  formatShareableNote,
} from '../utils/apologyLogic';
import { romanticAudio } from '../utils/romanticAudio';

export const FinalSurprise: React.FC = () => {
  const [loveSent, setLoveSent] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState<ResponseChoice | null>(null);
  const [feedback, setFeedback] = useState<ResponseFeedback | null>(null);
  const [customNote, setCustomNote] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSendLoveBack = () => {
    setLoveSent(true);
    romanticAudio.playHeartChime();

    // Splendid romantic confetti shower
    confetti({
      particleCount: 80,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#762E43', '#E8D5C4', '#C6A58A', '#FFFBF7', '#D67E94'],
      scalar: 1.2,
    });
  };

  const handleSelectChoice = (choice: ResponseChoice) => {
    setSelectedChoice(choice);
    const fb = getResponseFeedback(choice);
    setFeedback(fb);

    if (choice === 'forgiven') {
      confetti({
        particleCount: 65,
        spread: 80,
        origin: { y: 0.7 },
        colors: ['#762E43', '#F8F0E7', '#C6A58A'],
      });
      romanticAudio.playHeartChime();
    } else {
      romanticAudio.playPetalPop();
    }
  };

  const handleCopyMessage = () => {
    if (!selectedChoice) return;
    const text = formatShareableNote(selectedChoice, customNote);
    navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsAppShare = () => {
    if (!selectedChoice) return;
    const text = formatShareableNote(selectedChoice, customNote);
    const encoded = encodeURIComponent(text);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
  };

  return (
    <section
      id="final-surprise"
      className="relative min-h-screen py-24 px-4 md:px-6 flex flex-col items-center justify-center text-center overflow-hidden bg-gradient-to-b from-transparent via-[#762E43]/5 to-[#762E43]/20"
    >
      {/* Background radial rose bokeh */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(118,46,67,0.18),transparent_70%)] pointer-events-none" />

      {/* Main Glass Card with Burgundy Accent */}
      <div className="relative z-10 w-full max-w-2xl mx-auto glass-card rounded-3xl p-6 sm:p-10 md:p-12 shadow-2xl border border-[#C6A58A]/50">
        {/* Glowing glass heart */}
        <div className="relative mx-auto mb-6 flex items-center justify-center">
          <div className="absolute w-24 h-24 rounded-full bg-[#762E43]/25 blur-xl animate-gentle-pulse" />
          <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-[#8C344E] to-[#762E43] shadow-lg border border-[#C6A58A]/50 flex items-center justify-center">
            <Heart className="w-8 h-8 text-[#F8F0E7] fill-current animate-pulse" />
          </div>
        </div>

        {/* Section Heading */}
        <div className="text-xs uppercase tracking-widest text-[#C6A58A] font-semibold mb-2">
          Forever & Always
        </div>
        <h2 className="font-serif-romantic text-3xl sm:text-4xl md:text-5xl font-bold text-[#762E43] tracking-tight">
          One last thing, my Nisha…
        </h2>

        {/* Sincere final message from PRD */}
        <div className="mt-6 space-y-4 font-editorial text-lg sm:text-xl text-[#3D1A25] leading-relaxed text-left sm:text-center">
          <p>
            No matter how busy life gets, I never want you to feel like you're alone in it.
          </p>
          <p>
            I want to be the person you can tell everything to — the person who listens, who makes you laugh, who gives you comfort, and who makes you feel loved even on your hardest days.
          </p>
          <p className="font-medium text-[#762E43]">
            I'm sorry for making you feel otherwise.
          </p>
          <p className="font-serif-romantic text-xl sm:text-2xl font-bold text-[#762E43] pt-2">
            I love you, my little princess.
          </p>
          <p className="font-handwritten text-2xl sm:text-3xl text-[#5C2334] pt-2">
            Forever your slightly silly, very sorry BANDAR. 🐒❤️
          </p>
        </div>

        {/* Primary Final Action */}
        {!loveSent ? (
          <div className="mt-8">
            <button
              onClick={handleSendLoveBack}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#762E43] via-[#8C344E] to-[#762E43] text-[#F8F0E7] font-medium text-base sm:text-lg shadow-xl shadow-[#762E43]/30 hover:shadow-[#762E43]/45 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2.5 mx-auto border border-[#C6A58A]/60 group"
            >
              <span>Send a little love back ♡</span>
              <Heart className="w-5 h-5 fill-current text-rose-300 group-hover:scale-125 transition-transform" />
            </button>
            <p className="text-xs text-[#762E43]/70 font-handwritten text-base mt-2">
              (Only if and when your heart feels ready, no pressure at all)
            </p>
          </div>
        ) : (
          /* Response Choices Area */
          <div className="mt-8 pt-6 border-t border-[#C6A58A]/35 animate-fadeIn">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E8D5C4]/60 text-xs font-semibold text-[#762E43] mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#C6A58A]" />
              <span>Your love has made this BANDAR's day! ♡</span>
            </div>

            <h3 className="font-serif-romantic text-xl font-bold text-[#762E43] mb-2">
              How are you feeling right now, Nisha?
            </h3>
            <p className="text-xs text-[#5C2334]/80 mb-5 max-w-md mx-auto">
              Choose whatever feels honest to you. There is no right or wrong answer:
            </p>

            {/* 3 Playful Choices */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
              <button
                onClick={() => handleSelectChoice('forgiven')}
                className={`w-full sm:w-auto px-5 py-3 rounded-full text-sm font-medium transition-all flex items-center justify-center gap-2 border ${
                  selectedChoice === 'forgiven'
                    ? 'bg-[#762E43] text-[#F8F0E7] border-[#C6A58A] shadow-md scale-105'
                    : 'glass-card text-[#762E43] border-[#C6A58A]/40 hover:bg-white/80 hover:scale-102'
                }`}
              >
                <span>I forgive you ♡</span>
              </button>

              <button
                onClick={() => handleSelectChoice('still_angry')}
                className={`w-full sm:w-auto px-5 py-3 rounded-full text-sm font-medium transition-all flex items-center justify-center gap-2 border ${
                  selectedChoice === 'still_angry'
                    ? 'bg-[#762E43] text-[#F8F0E7] border-[#C6A58A] shadow-md scale-105'
                    : 'glass-card text-[#762E43] border-[#C6A58A]/40 hover:bg-white/80 hover:scale-102'
                }`}
              >
                <span>Still a little angry 😤</span>
              </button>

              <button
                onClick={() => handleSelectChoice('make_it_up')}
                className={`w-full sm:w-auto px-5 py-3 rounded-full text-sm font-medium transition-all flex items-center justify-center gap-2 border ${
                  selectedChoice === 'make_it_up'
                    ? 'bg-[#762E43] text-[#F8F0E7] border-[#C6A58A] shadow-md scale-105'
                    : 'glass-card text-[#762E43] border-[#C6A58A]/40 hover:bg-white/80 hover:scale-102'
                }`}
              >
                <span>Come make it up to me 🥺</span>
              </button>
            </div>

            {/* Sincere Loving Reaction to Choice */}
            {feedback && (
              <div className="glass-card rounded-2xl p-5 border border-[#C6A58A]/50 text-left max-w-lg mx-auto mb-6 animate-fadeIn">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-wider text-[#C6A58A] font-bold">
                    {feedback.badge}
                  </span>
                  <span className="text-xs font-handwritten text-[#762E43] text-base font-bold">
                    Bandar reaction
                  </span>
                </div>
                <h4 className="font-serif-romantic text-lg font-bold text-[#762E43]">
                  {feedback.headline}
                </h4>
                <p className="font-editorial text-sm sm:text-base text-[#4A2833] mt-1.5 leading-relaxed">
                  {feedback.body}
                </p>
                <div className="mt-3 p-2 rounded-xl bg-[#E8D5C4]/40 text-xs font-medium text-[#762E43] italic">
                  👉 {feedback.actionPrompt}
                </div>
              </div>
            )}

            {/* Optional message to send back */}
            {selectedChoice && (
              <div className="max-w-md mx-auto text-left animate-fadeIn">
                <label
                  htmlFor="nisha-note"
                  className="block text-xs uppercase tracking-wider text-[#762E43] font-semibold mb-1"
                >
                  Add a personal note for your Bandar (optional):
                </label>
                <textarea
                  id="nisha-note"
                  rows={2}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="e.g. You better bring my favourite dessert tomorrow! ♡"
                  className="w-full rounded-xl p-3 text-sm border border-[#C6A58A]/40 bg-[#FFFDFB]/80 text-[#3D1A25] placeholder:text-[#C6A58A]/70 focus:outline-none focus:ring-2 focus:ring-[#762E43]/40"
                />

                <div className="mt-3 flex flex-col sm:flex-row items-center gap-2">
                  <button
                    onClick={handleWhatsAppShare}
                    className="w-full sm:flex-1 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white text-xs font-semibold shadow-md transition-all flex items-center justify-center gap-1.5 active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Send directly on WhatsApp</span>
                  </button>

                  <button
                    onClick={handleCopyMessage}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-full glass-card hover:bg-white/80 text-xs font-semibold text-[#762E43] border border-[#C6A58A]/40 transition-all flex items-center justify-center gap-1.5 active:scale-95"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#C6A58A]" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
