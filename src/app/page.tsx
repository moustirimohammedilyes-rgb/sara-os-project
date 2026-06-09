'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import OpeningSequence from '@/components/sara-os/OpeningSequence';
import ProfileScan from '@/components/sara-os/ProfileScan';
import TimelineJourney from '@/components/sara-os/TimelineJourney';
import AchievementChamber from '@/components/sara-os/AchievementChamber';
import MemoryGallery from '@/components/sara-os/MemoryGallery';
import CelebrationSequence from '@/components/sara-os/CelebrationSequence';
import DigitalCertificate from '@/components/sara-os/DigitalCertificate';
import PersonalMessage from '@/components/sara-os/PersonalMessage';
import FinalScene from '@/components/sara-os/FinalScene';
import NavigationDots from '@/components/sara-os/NavigationDots';
import { getSoundEffects } from '@/lib/soundEffects';
import confetti from 'canvas-confetti';

// Dynamic import for Three.js to avoid SSR issues
const ParticleBackground = dynamic(
  () => import('@/components/sara-os/ParticleBackground'),
  { ssr: false }
);

const sections = [
  'PROFILE SCAN',
  'TIMELINE',
  'ACHIEVEMENTS',
  'GALLERY',
  'CELEBRATION',
  'CERTIFICATE',
  'MESSAGE',
  'FINAL',
];

const sectionComponents = [
  ProfileScan,
  TimelineJourney,
  AchievementChamber,
  MemoryGallery,
  CelebrationSequence,
  DigitalCertificate,
  PersonalMessage,
  FinalScene,
];

// Konami code: up up down down left right left right b a
const KONAMI_CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export default function SaraOS() {
  const [openingComplete, setOpeningComplete] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [easterEggTriggered, setEasterEggTriggered] = useState(false);
  const [showMobileHint, setShowMobileHint] = useState(false);
  const scrollCooldown = useRef(false);
  const touchStart = useRef({ x: 0, y: 0 });
  const konamiIndex = useRef(0);
  const sfx = getSoundEffects();

  useEffect(() => {
    sfx.setEnabled(audioEnabled);
  }, [audioEnabled, sfx]);

  // Show mobile hint on touch devices
  useEffect(() => {
    if (!openingComplete) return;
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
      const showTimer = setTimeout(() => setShowMobileHint(true), 100);
      const hideTimer = setTimeout(() => setShowMobileHint(false), 5100);
      return () => {
        clearTimeout(showTimer);
        clearTimeout(hideTimer);
      };
    }
  }, [openingComplete]);

  const navigateToSection = useCallback((index: number) => {
    if (isTransitioning || index === currentSection || index < 0 || index >= sections.length) return;
    setIsTransitioning(true);
    sfx.playTransition();
    setCurrentSection(index);
    setTimeout(() => setIsTransitioning(false), 800);
  }, [currentSection, isTransitioning, sfx]);

  const handleOpeningComplete = useCallback(() => {
    setOpeningComplete(true);
    setTimeout(() => setShowNav(true), 1000);
  }, []);

  // Easter egg handler
  const triggerEasterEgg = useCallback(() => {
    if (easterEggTriggered) return;
    setEasterEggTriggered(true);
    sfx.playCelebration();

    // Massive confetti burst
    const duration = 3000;
    const end = Date.now() + duration;
    const interval = setInterval(() => {
      if (Date.now() > end) {
        clearInterval(interval);
        return;
      }
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#00f0ff', '#a855f7', '#fbbf24', '#ec4899', '#34d399'],
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#00f0ff', '#a855f7', '#fbbf24', '#ec4899', '#34d399'],
      });
    }, 50);

    setTimeout(() => setEasterEggTriggered(false), 5000);
  }, [easterEggTriggered, sfx]);

  // Wheel navigation
  useEffect(() => {
    if (!openingComplete) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (scrollCooldown.current) return;
      scrollCooldown.current = true;

      const direction = e.deltaY > 0 ? 1 : -1;
      navigateToSection(currentSection + direction);

      setTimeout(() => {
        scrollCooldown.current = false;
      }, 1200);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [openingComplete, currentSection, navigateToSection]);

  // Touch navigation
  useEffect(() => {
    if (!openingComplete) return;

    const handleTouchStart = (e: TouchEvent) => {
      touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const deltaY = touchStart.current.y - e.changedTouches[0].clientY;
      const deltaX = touchStart.current.x - e.changedTouches[0].clientX;

      if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 40) {
        const direction = deltaY > 0 ? 1 : -1;
        navigateToSection(currentSection + direction);
      }
    };

    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchend', handleTouchEnd);
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [openingComplete, currentSection, navigateToSection]);

  // Keyboard navigation + Konami code
  useEffect(() => {
    if (!openingComplete) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Konami code detection
      if (e.key === KONAMI_CODE[konamiIndex.current]) {
        konamiIndex.current++;
        if (konamiIndex.current === KONAMI_CODE.length) {
          triggerEasterEgg();
          konamiIndex.current = 0;
          return;
        }
      } else {
        konamiIndex.current = 0;
        // Check if the current key starts a new sequence
        if (e.key === KONAMI_CODE[0]) {
          konamiIndex.current = 1;
        }
      }

      switch (e.key) {
        case 'ArrowDown':
        case 'ArrowRight':
        case 'PageDown':
          e.preventDefault();
          navigateToSection(currentSection + 1);
          break;
        case 'ArrowUp':
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          navigateToSection(currentSection - 1);
          break;
        case 'Home':
          e.preventDefault();
          navigateToSection(0);
          break;
        case 'End':
          e.preventDefault();
          navigateToSection(sections.length - 1);
          break;
        case 'm':
        case 'M':
          setAudioEnabled(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openingComplete, currentSection, navigateToSection, triggerEasterEgg]);

  const CurrentSectionComponent = sectionComponents[currentSection];

  return (
    <main className="relative w-full h-screen overflow-hidden bg-black">
      {/* Three.js particle background */}
      <ParticleBackground />

      {/* Opening sequence */}
      <AnimatePresence>
        {!openingComplete && (
          <OpeningSequence onComplete={handleOpeningComplete} />
        )}
      </AnimatePresence>

      {/* Main content */}
      {openingComplete && (
        <>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSection}
              className="absolute inset-0 overflow-y-auto"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <CurrentSectionComponent />
            </motion.div>
          </AnimatePresence>

          {/* Navigation dots */}
          {showNav && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <NavigationDots
                sections={sections}
                currentSection={currentSection}
                onNavigate={navigateToSection}
              />
            </motion.div>
          )}

          {/* Sound toggle */}
          <motion.button
            className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-40 w-11 h-11 sm:w-11 sm:h-11 glass-card flex items-center justify-center text-white/40 hover:text-white/80 transition-colors touch-manipulation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            onClick={() => {
              setAudioEnabled(prev => !prev);
              sfx.playKeyClick();
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title={audioEnabled ? 'Mute (M)' : 'Unmute (M)'}
          >
            {audioEnabled ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            )}
          </motion.button>

          {/* Section counter */}
          <motion.div
            className="fixed bottom-3 left-3 sm:bottom-6 sm:left-6 z-40 font-mono text-[10px] text-white/20 tracking-wider"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <span className="text-[var(--sara-cyan)]/40">{String(currentSection + 1).padStart(2, '0')}</span>
            <span className="mx-1">/</span>
            <span>{String(sections.length).padStart(2, '0')}</span>
          </motion.div>

          {/* Desktop keyboard hint */}
          <motion.div
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 font-mono text-[10px] text-white/15 tracking-wider hidden md:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            SCROLL OR ARROW KEYS TO NAVIGATE • M TO MUTE
          </motion.div>

          {/* Mobile touch hint */}
          <AnimatePresence>
            {showMobileHint && (
              <motion.div
                className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 glass-card px-5 py-2.5 sm:px-6 sm:py-3 font-mono text-[11px] sm:text-xs text-white/60 tracking-wider md:hidden"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                SWIPE UP OR DOWN TO NAVIGATE
              </motion.div>
            )}
          </AnimatePresence>

          {/* Easter egg celebration */}
          <AnimatePresence>
            {easterEggTriggered && (
              <motion.div
                className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="glass-card-glow px-8 py-6 text-center">
                  <p className="font-mono text-xs text-[var(--sara-gold)]/60 tracking-[0.3em] mb-2">
                    SECRET UNLOCKED
                  </p>
                  <p className="text-2xl font-bold text-[var(--sara-gold)] glow-text-gold">
                    Sara is loved forever
                  </p>
                  <p className="text-sm text-white/50 mt-2">
                    From Ilyes, with all his love
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </main>
  );
}
