'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { getSoundEffects } from '@/lib/soundEffects';

export default function CelebrationSequence() {
  const [phase, setPhase] = useState<'idle' | 'birthday' | 'degree' | 'celebration'>('idle');
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; color: string; delay: number }>>([]);
  const sfx = getSoundEffects();
  const hasPlayed = useRef(false);

  const fireConfetti = useCallback(async () => {
    await confetti({
      particleCount: 80,
      spread: 80,
      origin: { y: 0.65 },
      colors: ['#00f0ff', '#a855f7', '#fbbf24', '#ec4899'],
      shapes: ['circle', 'square'],
    });
  }, []);

  const fireConfettiBurst = useCallback(async () => {
    const end = Date.now() + 2500;
    const interval = setInterval(() => {
      if (Date.now() > end) {
        clearInterval(interval);
        return;
      }
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#00f0ff', '#a855f7', '#fbbf24'],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#ec4899', '#34d399', '#fbbf24'],
      });
    }, 50);
  }, []);

  useEffect(() => {
    if (hasPlayed.current) return;
    hasPlayed.current = true;

    const newParticles = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1.5,
      color: ['#00f0ff', '#a855f7', '#fbbf24', '#ec4899', '#34d399'][Math.floor(Math.random() * 5)],
      delay: Math.random() * 2,
    }));
    setParticles(newParticles);

    const runSequence = async () => {
      await new Promise(r => setTimeout(r, 600));

      setPhase('birthday');
      sfx.playAchievementUnlock();
      await fireConfetti();
      await new Promise(r => setTimeout(r, 2200));

      setPhase('degree');
      sfx.playCelebration();
      await fireConfetti();
      await new Promise(r => setTimeout(r, 2200));

      setPhase('celebration');
      sfx.playCelebration();
      await fireConfettiBurst();
    };

    const timer = setTimeout(runSequence, 400);
    return () => clearTimeout(timer);
  }, [fireConfetti, fireConfettiBurst, sfx]);

  return (
    <section className="section-container">
      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          animate={{ y: [0, -25, 0], opacity: [0.15, 0.5, 0.15] }}
          transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: p.delay }}
        />
      ))}

      <div className="absolute inset-0 bg-ambient-gold" />

      <div className="relative z-10 w-full max-w-2xl text-center">
        {/* Section header */}
        <motion.div
          className="mb-8 sm:mb-12 md:mb-14"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-tag text-[var(--sara-gold)]">SECTION 05</p>
          <h2 className="section-title text-white">
            CELEBRATION <span className="text-[var(--sara-gold)]">PROTOCOL</span>
          </h2>
          <p className="section-subtitle">INITIATING FESTIVITY SEQUENCE</p>
        </motion.div>

        {/* Birthday Achievement */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={phase !== 'idle' ? { opacity: 1, scale: 1 } : {}}
          transition={{ type: 'spring', duration: 0.7 }}
        >
          <div className="glass-card-glow inline-block px-4 py-4 sm:px-8 sm:py-7 md:px-12 md:py-9 relative overflow-hidden">
            <motion.div
              className="absolute inset-0 rounded-xl sm:rounded-2xl"
              style={{
                background: 'linear-gradient(45deg, var(--sara-pink), var(--sara-gold), var(--sara-pink))',
                backgroundSize: '200% 200%',
              }}
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <div className="relative bg-[#050510] rounded-lg sm:rounded-xl p-4 sm:p-7 md:p-9">
              <motion.div
                animate={{
                  textShadow: ['0 0 8px rgba(236,72,153,0.2)', '0 0 25px rgba(236,72,153,0.5)', '0 0 8px rgba(236,72,153,0.2)'],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <p className="font-mono text-[10px] text-[var(--sara-pink)]/50 tracking-[0.3em] mb-2">
                  ACHIEVEMENT UNLOCKED
                </p>
                <p className="text-base sm:text-xl md:text-3xl font-bold text-[var(--sara-pink)]">
                  Birthday 🎂
                </p>
                <p className="text-xs sm:text-sm text-white/45 mt-2">Happy 24th Birthday, Sara!</p>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Master's Degree Achievement */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={phase === 'degree' || phase === 'celebration' ? { opacity: 1, scale: 1 } : {}}
          transition={{ type: 'spring', duration: 0.7 }}
        >
          <div className="glass-card-glow inline-block px-4 py-4 sm:px-8 sm:py-7 md:px-12 md:py-9 relative overflow-hidden">
            <motion.div
              className="absolute inset-0 rounded-xl sm:rounded-2xl"
              style={{
                background: 'linear-gradient(45deg, var(--sara-gold), var(--sara-cyan), var(--sara-gold))',
                backgroundSize: '200% 200%',
              }}
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <div className="relative bg-[#050510] rounded-lg sm:rounded-xl p-4 sm:p-7 md:p-9">
              <motion.div
                animate={{
                  textShadow: ['0 0 8px rgba(251,191,36,0.2)', '0 0 25px rgba(251,191,36,0.5)', '0 0 8px rgba(251,191,36,0.2)'],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <p className="font-mono text-[10px] text-[var(--sara-gold)]/50 tracking-[0.3em] mb-2">
                  ACHIEVEMENT UNLOCKED
                </p>
                <p className="text-base sm:text-xl md:text-3xl font-bold text-[var(--sara-gold)]">
                  Master&apos;s Degree 🎓
                </p>
                <p className="text-xs sm:text-sm text-white/45 mt-2">Congratulations on your graduation!</p>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Celebration text */}
        {phase === 'celebration' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            <p className="font-mono text-[10px] text-white/25 tracking-[0.2em]">
              CELEBRATION PROTOCOL ACTIVE
            </p>
            <div className="flex items-center justify-center gap-3 mt-3">
              {['♥', '★', '✦', '♛', '◈'].map((symbol, i) => (
                <motion.span
                  key={i}
                  className="text-lg"
                  style={{ color: ['#ec4899', '#fbbf24', '#00f0ff', '#a855f7', '#34d399'][i] }}
                  animate={{ y: [0, -8, 0], rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}
                >
                  {symbol}
                </motion.span>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
