'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { getSoundEffects } from '@/lib/soundEffects';

// Dynamic age calculation from June 10, 2002
function getAge(): number {
  const birth = new Date(2002, 5, 10);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const monthDiff = now.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birth.getDate())) {
    age--;
  }
  return Math.max(age, 24);
}

export default function ProfileScan() {
  const [scanProgress, setScanProgress] = useState(0);
  const [showStats, setShowStats] = useState(false);
  const [showYears, setShowYears] = useState(false);
  const saraAge = getAge();
  const sfx = getSoundEffects();
  const hasPlayed = useRef(false);

  useEffect(() => {
    if (hasPlayed.current) return;
    hasPlayed.current = true;

    const runScan = async () => {
      for (let i = 0; i <= 100; i += 2) {
        setScanProgress(i);
        if (i % 12 === 0) sfx.playScanBeep();
        await new Promise(r => setTimeout(r, 25));
      }

      await new Promise(r => setTimeout(r, 400));
      setShowStats(true);
      sfx.playAchievementUnlock();
      await new Promise(r => setTimeout(r, 1800));
      setShowYears(true);
      sfx.playCelebration();
    };

    const timer = setTimeout(runScan, 500);
    return () => clearTimeout(timer);
  }, [sfx]);

  return (
    <section className="section-container">
      {/* Background effects */}
      <div className="absolute inset-0 hex-grid opacity-[0.07]" />
      <div className="absolute inset-0 bg-ambient-cyan" />

      <div className="relative z-10 w-full max-w-4xl">
        {/* Section header */}
        <motion.div
          className="text-center mb-8 sm:mb-12 md:mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-tag text-[var(--sara-cyan)]">SECTION 01</p>
          <h2 className="section-title text-white">
            PROFILE <span className="text-[var(--sara-cyan)]">SCAN</span>
          </h2>
          <p className="section-subtitle">BIOMETRIC IDENTITY ANALYSIS</p>
        </motion.div>

        {/* Profile card */}
        <motion.div
          className="glass-card-glow p-4 sm:p-6 md:p-10 relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Scan line effect */}
          <div className="absolute inset-0 scan-line pointer-events-none" />

          {/* Scan progress bar */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/5">
            <motion.div
              className="h-full bg-gradient-to-r from-[var(--sara-cyan)] via-[var(--sara-purple)] to-[var(--sara-cyan)]"
              style={{ width: `${scanProgress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 sm:gap-6 md:gap-12">
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <motion.div
                className="w-24 h-24 sm:w-36 sm:h-36 md:w-48 md:h-48 rounded-full border border-[var(--sara-cyan)]/30 flex items-center justify-center relative overflow-hidden"
                animate={scanProgress < 100 ? {
                  boxShadow: ['0 0 25px rgba(0,240,255,0.1)', '0 0 50px rgba(0,240,255,0.25)', '0 0 25px rgba(0,240,255,0.1)']
                } : {
                  boxShadow: '0 0 35px rgba(0,240,255,0.15), 0 0 70px rgba(168,85,247,0.08)'
                }}
                transition={{ duration: 2, repeat: scanProgress < 100 ? Infinity : 0 }}
              >
                <div className="absolute inset-0 holographic opacity-10" />
                {/* Profile photo */}
                <div className="relative z-10 w-full h-full">
                  <img
                    src="/images/sara-2.jpeg"
                    alt="Sara Laaradj"
                    className="w-full h-full object-cover rounded-full"
                    style={{ filter: scanProgress < 100 ? 'blur(8px) grayscale(50%)' : 'blur(0px) grayscale(0%)', transition: 'filter 1.5s ease-out' }}
                  />
                  {/* Scan overlay */}
                  {scanProgress < 100 && (
                    <div className="absolute inset-0 rounded-full bg-gradient-to-b from-transparent via-[var(--sara-cyan)]/10 to-transparent" />
                  )}
                </div>

                {/* Rotating rings */}
                <motion.div
                  className="absolute inset-[-6px] rounded-full border border-dashed border-[var(--sara-cyan)]/15"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />
                <motion.div
                  className="absolute inset-[-14px] rounded-full border border-dashed border-[var(--sara-purple)]/10"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                />
              </motion.div>

              {/* Status badge */}
              <motion.div
                className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex items-center gap-2 glass-card px-3 py-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--sara-green)] pulse-ring" />
                <span className="font-mono text-[9px] text-[var(--sara-green)] tracking-wider">ONLINE</span>
              </motion.div>
            </div>

            {/* Profile data */}
            <div className="flex-1 text-center md:text-left space-y-3 sm:space-y-5">
              <div className="space-y-4">
                <div>
                  <p className="data-label">SUBJECT NAME</p>
                  <p className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Sara Laaradj</p>
                </div>

                <div>
                  <p className="data-label">BIRTH DATE</p>
                  <p className="text-sm sm:text-lg text-white/70">June 10, 2002</p>
                </div>

                <div>
                  <p className="data-label">CLASSIFICATION</p>
                  <div className="flex items-center gap-2">
                    <span className="text-lg text-[var(--sara-gold)] glow-text-gold">PREMIUM</span>
                    <span className="text-[var(--sara-gold)]/40 text-xs">&#9733;</span>
                  </div>
                </div>
              </div>

              {/* Scan status */}
              <motion.div
                className="font-mono text-xs"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {scanProgress < 100 ? (
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 border border-[var(--sara-cyan)] border-t-transparent rounded-full animate-spin" />
                    <span className="text-[var(--sara-cyan)]/50">SCANNING... {scanProgress}%</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--sara-green)]" />
                    <span className="text-[var(--sara-green)]/70">SYSTEM ANALYSIS COMPLETE</span>
                  </div>
                )}
              </motion.div>
            </div>
          </div>

          {/* Stats section */}
          {showStats && (
            <motion.div
              className="mt-8 pt-6 border-t border-[var(--sara-border)]"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-5 text-center mt-4 sm:mt-6">
                {[
                  { label: 'YEARS ACTIVE', value: String(saraAge), color: 'var(--sara-cyan)' },
                  { label: 'DEGREE', value: 'MSc', color: 'var(--sara-purple)' },
                  { label: 'STATUS', value: 'PREMIUM', color: 'var(--sara-gold)' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    className="glass-card p-2.5 sm:p-4 md:p-5"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.2 }}
                  >
                    <p className="data-label" style={{ color: `${stat.color}50` }}>{stat.label}</p>
                    <p className="text-base sm:text-xl md:text-2xl font-bold mt-1" style={{ color: stat.color }}>{stat.value}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Years of Growth */}
        {showYears && (
          <motion.div
            className="mt-6 sm:mt-8 space-y-2 sm:space-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {[
              { text: `${saraAge} Years of Growth`, color: 'var(--sara-cyan)' },
              { text: `${saraAge} Years of Learning`, color: 'var(--sara-purple)' },
              { text: `${saraAge} Years of Strength`, color: 'var(--sara-gold)' },
            ].map((item, i) => (
              <motion.div
                key={item.text}
                className="text-center"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.35, duration: 0.5 }}
              >
                <p className="text-lg md:text-xl font-light tracking-wide" style={{ color: item.color }}>
                  {item.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
