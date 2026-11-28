/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { RomanticLoader } from './components/RomanticLoader';
import { Navigation } from './components/Navigation';
import { FloatingPetals } from './components/FloatingPetals';
import { HeroSection } from './components/HeroSection';
import { ApologyLetter } from './components/ApologyLetter';
import { BandarCorner } from './components/BandarCorner';
import { OurMemories } from './components/OurMemories';
import { PromiseSection } from './components/PromiseSection';
import { FinalSurprise } from './components/FinalSurprise';
import { Footer } from './components/Footer';
import { romanticAudio } from './utils/romanticAudio';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [hasStartedMusic, setHasStartedMusic] = useState(false);

  useEffect(() => {
    // Check if ?autostart=1 query param is present
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      setIsLoading(false);
      setEnvelopeOpen(true);
      romanticAudio.start();
      setHasStartedMusic(true);
    }
  }, []);

  const handleOpenEnvelope = () => {
    setEnvelopeOpen(true);
    if (!hasStartedMusic) {
      romanticAudio.start();
      setHasStartedMusic(true);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8F0E7] text-[#3D1A25] relative selection:bg-[#762E43]/20 selection:text-[#762E43]">
      {/* Loading Screen */}
      {isLoading && (
        <RomanticLoader
          onComplete={() => {
            setIsLoading(false);
          }}
        />
      )}

      {/* Floating Rose Petals Background */}
      <FloatingPetals />

      {/* Navigation Header with inline Audio Controls */}
      <Navigation
        onOpenHeart={() => scrollToSection('apology-letter')}
        hasStartedMusic={hasStartedMusic}
        onStartMusic={() => setHasStartedMusic(true)}
      />

      {/* Main Experience Journey */}
      <main className="relative z-20">
        {/* Section 1: Hero Landing Screen with Love Envelope */}
        <HeroSection
          envelopeOpen={envelopeOpen}
          onOpenEnvelope={handleOpenEnvelope}
          onScrollToLetter={() => scrollToSection('apology-letter')}
        />

        {/* Section 2: Heartfelt Apology Letter */}
        <ApologyLetter onScrollToNext={() => scrollToSection('bandar-corner')} />

        {/* Section 3: The Bandar Corner (Features real boyfriend photo + monkey + Gussa meter) */}
        <BandarCorner onScrollToNext={() => scrollToSection('memories')} />

        {/* Section 4: Our Little Memories */}
        <OurMemories onScrollToNext={() => scrollToSection('promises')} />

        {/* Section 5: My Little Promises To You */}
        <PromiseSection onScrollToNext={() => scrollToSection('final-surprise')} />

        {/* Section 6: The Final Romantic Surprise */}
        <FinalSurprise />
      </main>

      {/* Footer with Secret Message Easter Egg */}
      <Footer onBackToTop={handleBackToTop} />
    </div>
  );
}
