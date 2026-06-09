'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getSoundEffects } from '@/lib/soundEffects';
import { speakWithMinDisplay, preloadVoices, stopSpeaking, isSpeechAvailable } from '@/lib/textToSpeech';

interface OpeningSequenceProps {
  onComplete: () => void;
}

const loadingSteps = [
  { text: 'INITIALIZING SARA OS...', delay: 500 },
  { text: 'Loading memories...', delay: 600 },
  { text: 'Loading achievements...', delay: 500 },
  { text: 'Loading dreams...', delay: 700 },
  { text: 'Compiling emotional data...', delay: 500 },
  { text: 'Decrypting heart protocols...', delay: 600 },
];

export default function OpeningSequence({ onComplete }: OpeningSequenceProps) {
  const [phase, setPhase] = useState<'loading' | 'access' | 'identity' | 'voice' | 'complete'>('loading');
  const [currentStep, setCurrentStep] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceReady, setVoiceReady] = useState(false);
  const sfx = getSoundEffects();
  const hasRun = useRef(false);

  const typeText = useCallback(async (text: string, speed: number = 35): Promise<void> => {
    for (let i = 0; i <= text.length; i++) {
      setDisplayText(text.slice(0, i));
      if (i < text.length && i % 2 === 0) sfx.playKeyClick();
      await new Promise(r => setTimeout(r, speed));
    }
  }, [sfx]);

  // Preload voices on mount
  useEffect(() => {
    preloadVoices().then(() => {
      setVoiceReady(isSpeechAvailable());
    });
  }, []);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const runSequence = async () => {
      // ===== LOADING PHASE =====
      for (let i = 0; i < loadingSteps.length; i++) {
        setCurrentStep(i);
        await typeText(loadingSteps[i].text, 28);
        await new Promise(r => setTimeout(r, loadingSteps[i].delay));
        setCompletedSteps(prev => [...prev, i]);
        setDisplayText('');
        await new Promise(r => setTimeout(r, 200));
      }

      // Brief pause after loading completes
      await new Promise(r => setTimeout(r, 800));

      // ===== ACCESS GRANTED PHASE =====
      setPhase('access');
      sfx.playAccessGranted();

      // Let the visual appear first
      await new Promise(r => setTimeout(r, 1200));

      // Speak with voice
      setIsSpeaking(true);
      await speakWithMinDisplay(
        'Access Granted. Security clearance, level 10.',
        5000,
        0.85
      );
      setIsSpeaking(false);

      // Extra pause to appreciate the moment
      await new Promise(r => setTimeout(r, 1500));

      // ===== IDENTITY PHASE =====
      setPhase('identity');
      sfx.playScanBeep();

      // Wait for name reveal animation
      await new Promise(r => setTimeout(r, 1500));

      // Speak identity
      setIsSpeaking(true);
      await speakWithMinDisplay(
        'Identity detected. Subject: Sara Laaradj. Born June 10th, 2002. Identity verified.',
        7000,
        0.85
      );
      setIsSpeaking(false);

      // Extra pause to show verified badge
      await new Promise(r => setTimeout(r, 1500));

      // ===== VOICE PHASE =====
      setPhase('voice');
      sfx.playHeartbeat();

      // Let the voice wave animation play briefly
      await new Promise(r => setTimeout(r, 1000));

      // Speak the cinematic message
      setIsSpeaking(true);
      await speakWithMinDisplay(
        'Hello Sara. Today is not just another day. Today, we celebrate your journey.',
        9000,
        0.8
      );
      setIsSpeaking(false);

      // Final pause to let the message sink in
      await new Promise(r => setTimeout(r, 2000));

      // ===== COMPLETE =====
      setPhase('complete');
      sfx.playTransition();
      await new Promise(r => setTimeout(r, 1200));
      onComplete();
    };

    runSequence();

    return () => {
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={phase}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
      >
        {/* Animated background grid */}
        <div className="absolute inset-0 hex-grid opacity-15" />
        <div className="absolute inset-0 bg-ambient-cyan" />

        {/* Scan line overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--sara-cyan)] to-transparent opacity-20"
            style={{ animation: 'scanDown 4s linear infinite' }} />
        </div>

        {/* Floating orbs - smaller on mobile */}
        <motion.div
          className="absolute w-48 sm:w-96 h-48 sm:h-96 rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, var(--sara-cyan), transparent 70%)' }}
          animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-32 sm:w-64 h-32 sm:h-64 rounded-full opacity-[0.02]"
          style={{ background: 'radial-gradient(circle, var(--sara-purple), transparent 70%)' }}
          animate={{ x: [0, -20, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-xl w-full">
          {phase === 'loading' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-10"
            >
              {/* System logo */}
              <div className="mb-8 sm:mb-12">
                <motion.div
                  className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full border border-[var(--sara-cyan)]/50 flex items-center justify-center relative"
                  animate={{
                    boxShadow: ['0 0 30px rgba(0,240,255,0.15)', '0 0 60px rgba(0,240,255,0.3)', '0 0 30px rgba(0,240,255,0.15)']
                  }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                >
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--sara-cyan)]/10 to-[var(--sara-purple)]/10" />
                  <span className="text-[var(--sara-cyan)] font-mono text-xl sm:text-2xl font-bold relative z-10">S</span>
                  <motion.div
                    className="absolute inset-[-6px] rounded-full border border-dashed border-[var(--sara-cyan)]/20"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                  />
                </motion.div>
                <motion.p
                  className="text-[var(--sara-cyan)]/40 font-mono text-[10px] mt-5 tracking-[0.4em]"
                  animate={{ opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                >
                  SARA OS v2.4.0
                </motion.p>
              </div>

              {/* Loading steps */}
              <div className="space-y-2 sm:space-y-3 text-left max-w-xs mx-auto">
                {loadingSteps.map((step, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-2 sm:gap-3 font-mono text-[11px] sm:text-xs"
                    initial={{ opacity: 0, x: -10 }}
                    animate={i <= currentStep ? { opacity: 1, x: 0 } : { opacity: 0.15 }}
                    transition={{ duration: 0.3 }}
                  >
                    {completedSteps.includes(i) ? (
                      <span className="text-[var(--sara-green)] text-[10px]">&#10003;</span>
                    ) : i === currentStep ? (
                      <div className="w-2 h-2 border border-[var(--sara-cyan)] border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-white/10" />
                    )}
                    <span className={completedSteps.includes(i) ? 'text-white/40 line-through' : i === currentStep ? 'text-[var(--sara-cyan)]' : 'text-white/15'}>
                      {step.text}
                    </span>
                    {i === currentStep && displayText && (
                      <span className="text-[var(--sara-cyan)]/60 text-[10px] ml-auto">
                        {Math.round(((currentStep + 1) / loadingSteps.length) * 100)}%
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Progress bar */}
              <div className="max-w-xs mx-auto">
                <div className="h-[1px] bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[var(--sara-cyan)] via-[var(--sara-purple)] to-[var(--sara-cyan)]"
                    initial={{ width: '0%' }}
                    animate={{ width: `${((currentStep + 1) / loadingSteps.length) * 100}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {phase === 'access' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              {/* Glitch effect */}
              <motion.div
                className="absolute inset-0 opacity-10"
                animate={{
                  background: [
                    'transparent',
                    'linear-gradient(0deg, transparent 49.5%, var(--sara-cyan) 49.5%, var(--sara-cyan) 50.5%, transparent 50.5%)',
                    'transparent',
                    'linear-gradient(0deg, transparent 49.5%, var(--sara-purple) 49.5%, var(--sara-purple) 50.5%, transparent 50.5%)',
                    'transparent',
                  ]
                }}
                transition={{ duration: 0.3, repeat: 2, repeatDelay: 0.5 }}
              />

              <motion.div
                className="inline-block"
                animate={{
                  textShadow: ['0 0 10px rgba(0,240,255,0.2)', '0 0 50px rgba(0,240,255,0.5)', '0 0 10px rgba(0,240,255,0.2)']
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="text-[var(--sara-cyan)] font-mono text-xl sm:text-3xl md:text-5xl font-bold tracking-[0.1em] sm:tracking-[0.25em]">
                  ACCESS GRANTED
                </span>
              </motion.div>

              <motion.div
                className="h-[1px] mx-auto bg-gradient-to-r from-transparent via-[var(--sara-cyan)] to-transparent"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 200, opacity: 0.6 }}
                transition={{ duration: 1.2, delay: 0.3 }}
              />

              <motion.p
                className="font-mono text-[11px] sm:text-xs text-[var(--sara-green)]/60 tracking-[0.2em] sm:tracking-[0.3em]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                SECURITY CLEARANCE: LEVEL 10
              </motion.p>

              {/* Voice indicator */}
              <VoiceIndicator active={isSpeaking} />
            </motion.div>
          )}

          {phase === 'identity' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <p className="font-mono text-[10px] sm:text-[10px] text-[var(--sara-cyan)]/40 tracking-[0.35em] sm:tracking-[0.5em] mb-6 sm:mb-8">
                IDENTITY DETECTED
              </p>

              {/* Name reveal */}
              <div className="overflow-hidden py-1 sm:py-2">
                <motion.h2
                  className="text-2xl sm:text-4xl md:text-6xl font-bold text-white tracking-wide"
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  Sara Laaradj
                </motion.h2>
              </div>

              {/* Verified badge */}
              <motion.div
                className="flex items-center justify-center gap-2 sm:gap-3 mt-6 sm:mt-8"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, type: 'spring' }}
              >
                <div className="glass-card px-3 sm:px-4 py-1.5 sm:py-2 flex items-center gap-2">
                  <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-[var(--sara-green)] pulse-ring" />
                  <span className="font-mono text-[10px] sm:text-xs text-[var(--sara-green)]">IDENTITY VERIFIED</span>
                </div>
              </motion.div>

              {/* Birth date */}
              <motion.p
                className="font-mono text-xs sm:text-sm text-white/30 tracking-wider"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                BORN: JUNE 10, 2002
              </motion.p>

              {/* Voice indicator */}
              <VoiceIndicator active={isSpeaking} />
            </motion.div>
          )}

          {phase === 'voice' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5 }}
              className="space-y-8"
            >
              {/* AI Voice wave */}
              <div className="flex items-center justify-center gap-[2px] sm:gap-[3px] mb-6 sm:mb-10">
                {Array.from({ length: 20 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-[2px] rounded-full"
                    style={{
                      background: `linear-gradient(180deg, var(--sara-cyan), var(--sara-purple))`,
                    }}
                    animate={{
                      height: [3, 12 + Math.sin(i * 0.5) * 18, 3],
                    }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      delay: i * 0.05,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>

              {/* Voice message */}
              <div className="space-y-3 sm:space-y-5">
                <motion.p
                  className="text-base sm:text-xl md:text-2xl text-white/80 leading-relaxed font-light"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  &quot;Hello Sara.
                </motion.p>
                <motion.p
                  className="text-base sm:text-xl md:text-2xl text-white/80 leading-relaxed font-light"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5, duration: 0.8 }}
                >
                  Today is not just another day.
                </motion.p>
                <motion.p
                  className="text-base sm:text-xl md:text-2xl text-[var(--sara-cyan)] leading-relaxed font-light glow-text-cyan"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.5, duration: 0.8 }}
                >
                  Today we celebrate your journey.&quot;
                </motion.p>
              </div>

              {/* Speaking indicator */}
              {isSpeaking && (
                <motion.div
                  className="flex items-center justify-center gap-2 mt-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center gap-1.5">
                    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 rounded-full bg-gradient-to-t from-[var(--sara-cyan)] to-[var(--sara-purple)]"
                        animate={{ height: [4, 18, 4] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.07 }}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[9px] text-[var(--sara-cyan)]/50 tracking-wider ml-2">AI VOICE NARRATING</span>
                </motion.div>
              )}
            </motion.div>
          )}
        </div>

        {/* Corner decorations */}
        <div className="absolute top-4 left-4 sm:top-5 sm:left-5 w-8 h-8 sm:w-10 sm:h-10 border-l border-t border-[var(--sara-cyan)]/20" />
        <div className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 sm:w-10 sm:h-10 border-r border-t border-[var(--sara-cyan)]/20" />
        <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 w-8 h-8 sm:w-10 sm:h-10 border-l border-b border-[var(--sara-cyan)]/20" />
        <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 w-8 h-8 sm:w-10 sm:h-10 border-r border-b border-[var(--sara-cyan)]/20" />

        {/* Bottom system info */}
        <div className="absolute bottom-7 left-0 right-0 text-center">
          <p className="font-mono text-[9px] text-white/15 tracking-[0.25em]">
            SARA OS LEGACY EDITION — BUILD 2026.06.10 — CLASSIFIED
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ========== Reusable Voice Indicator Component ========== */
function VoiceIndicator({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <motion.div
      className="flex items-center justify-center gap-1.5 mt-5"
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {[
        { color: 'bg-[var(--sara-cyan)]', delays: [0, 0.1, 0.2] },
        { color: 'bg-[var(--sara-purple)]', delays: [0.3, 0.4] },
      ].map((group, gi) =>
        group.delays.map((delay, i) => (
          <motion.div
            key={`${gi}-${i}`}
            className={`w-1 h-3 rounded-full ${group.color}`}
            animate={{ height: [3, 12 + Math.random() * 6, 3] }}
            transition={{ duration: 0.6, repeat: Infinity, delay }}
          />
        ))
      )}
      <span className="font-mono text-[9px] text-[var(--sara-cyan)]/40 tracking-wider ml-2">VOICE ACTIVE</span>
    </motion.div>
  );
}
