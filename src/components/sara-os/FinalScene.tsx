'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { getSoundEffects } from '@/lib/soundEffects';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
}

export default function FinalScene() {
  const [stars, setStars] = useState<Star[]>([]);
  const [visibleElements, setVisibleElements] = useState(0);
  const sfx = getSoundEffects();
  const hasPlayed = useRef(false);

  useEffect(() => {
    const newStars: Star[] = Array.from({ length: 120 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 0.5,
      opacity: Math.random() * 0.6 + 0.1,
      speed: Math.random() * 3 + 2,
    }));
    setStars(newStars);
  }, []);

  useEffect(() => {
    if (hasPlayed.current) return;
    hasPlayed.current = true;

    const revealSequence = async () => {
      await new Promise(r => setTimeout(r, 600));
      sfx.playHeartbeat();

      const delays = [1000, 500, 600, 800, 500, 600, 500, 800];
      for (let i = 0; i < delays.length; i++) {
        await new Promise(r => setTimeout(r, delays[i]));
        setVisibleElements(i + 1);
        sfx.playKeyClick();
      }

      await new Promise(r => setTimeout(r, 1200));
      sfx.playAccessGranted();
    };

    const timer = setTimeout(revealSequence, 400);
    return () => clearTimeout(timer);
  }, [sfx]);

  return (
    <section className="section-container">
      {/* Star field */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
            }}
            animate={{
              opacity: [star.opacity * 0.2, star.opacity, star.opacity * 0.2],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: star.speed,
              repeat: Infinity,
              delay: star.id * 0.015,
            }}
          />
        ))}
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.03)_0%,transparent_50%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-black/40 to-transparent" />

      <div className="relative z-10 w-full max-w-lg text-center">
        {visibleElements >= 1 && (
          <motion.p
            className="text-2xl md:text-4xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Dear Sara,
          </motion.p>
        )}

        {visibleElements >= 2 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <p className="text-lg md:text-xl text-[var(--sara-cyan)] glow-text-cyan mb-1.5">
              Happy Birthday.
            </p>
          </motion.div>
        )}

        {visibleElements >= 3 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <p className="text-lg md:text-xl text-[var(--sara-gold)] glow-text-gold mb-5">
              Congratulations on your Master&apos;s Degree.
            </p>
          </motion.div>
        )}

        {visibleElements >= 4 && (
          <motion.div
            className="mt-6 space-y-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-sm md:text-base text-white/50">May your future be filled with happiness,</p>
            <p className="text-sm md:text-base text-white/50">success,</p>
            <p className="text-sm md:text-base text-white/50">and beautiful opportunities.</p>
          </motion.div>
        )}

        {visibleElements >= 5 && (
          <motion.div
            className="mt-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', duration: 0.8 }}
          >
            <p className="text-lg md:text-xl font-bold text-[var(--sara-cyan)] glow-text-cyan">
              The best is yet to come.
            </p>
          </motion.div>
        )}

        {visibleElements >= 6 && (
          <motion.div
            className="mt-10 h-[1px] bg-gradient-to-r from-transparent via-[var(--sara-cyan)]/30 to-transparent mx-auto"
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{ duration: 1.2 }}
          />
        )}

        {visibleElements >= 7 && (
          <motion.div
            className="mt-6 space-y-2"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs text-white/35 font-light">
              Created with love by <span className="text-[var(--sara-pink)]">Ilyes Mohammed</span>
            </p>
            <p className="font-mono text-[9px] text-white/15 tracking-[0.3em]">
              JUNE 10, 2026
            </p>
          </motion.div>
        )}

        {visibleElements >= 8 && (
          <motion.div
            className="mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            <div className="flex items-center justify-center gap-2">
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-[var(--sara-cyan)]"
                animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <p className="font-mono text-[9px] text-[var(--sara-cyan)]/30 tracking-[0.5em]">
                SARA OS — LEGACY EDITION
              </p>
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-[var(--sara-cyan)]"
                animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
