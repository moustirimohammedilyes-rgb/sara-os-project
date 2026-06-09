'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { getSoundEffects } from '@/lib/soundEffects';

export default function PersonalMessage() {
  const [isOpened, setIsOpened] = useState(false);
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const sfx = getSoundEffects();
  const hasPlayed = useRef(false);

  const messageLines = [
    'Dear Sara,',
    '',
    'From the very first moment I met you,',
    'I knew my life would never be the same.',
    '',
    'You are not just the love of my life —',
    'you are my peace, my joy, my everything.',
    '',
    'Watching you achieve your Master\'s Degree',
    'fills my heart with so much pride.',
    'You worked so hard, and you never gave up.',
    '',
    'On your special day, I want you to know:',
    'you are the most beautiful soul I have ever known,',
    'and I am the luckiest person alive',
    'because you chose me.',
    '',
    'Happy Birthday, habibti.',
    'I love you more than words can say.',
    '',
    'Forever yours,',
    'Ilyes Mohammed',
  ];

  useEffect(() => {
    if (!isOpened || hasPlayed.current) return;
    hasPlayed.current = true;

    const revealLines = async () => {
      for (let i = 0; i < messageLines.length; i++) {
        await new Promise(r => setTimeout(r, messageLines[i] === '' ? 250 : 120));
        setVisibleLines(i + 1);
        if (messageLines[i] !== '' && i % 3 === 0) sfx.playKeyClick();
      }
    };

    revealLines();
  }, [isOpened, sfx]);

  return (
    <section className="section-container">
      <div className="absolute inset-0 bg-ambient-pink" />

      <div className="relative z-10 w-full max-w-lg">
        {/* Section header */}
        <motion.div
          className="text-center mb-8 sm:mb-10 md:mb-14"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-tag text-[var(--sara-pink)]">SECTION 07</p>
          <h2 className="section-title text-white">
            PERSONAL <span className="text-[var(--sara-pink)]">MESSAGE</span>
          </h2>
        </motion.div>

        {!isOpened ? (
          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              className="mx-auto cursor-pointer"
              onClick={() => {
                setIsOpened(true);
                sfx.playAccessGranted();
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="glass-card-glow p-5 sm:p-8 md:p-14 relative group">
                {/* Envelope icon */}
                <motion.div
                  className="mb-5"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                >
                  <svg width="48" height="36" viewBox="0 0 80 60" fill="none" className="mx-auto sm:w-16 sm:h-12">
                    <rect x="2" y="2" width="76" height="56" rx="4" stroke="var(--sara-pink)" strokeWidth="1.5" fill="rgba(236,72,153,0.03)" />
                    <path d="M2 2L40 33L78 2" stroke="var(--sara-pink)" strokeWidth="1.5" fill="none" />
                    <path d="M2 58L28 33" stroke="var(--sara-pink)" strokeWidth="0.8" opacity="0.4" />
                    <path d="M78 58L52 33" stroke="var(--sara-pink)" strokeWidth="0.8" opacity="0.4" />
                  </svg>
                </motion.div>

                <motion.p
                  className="text-[var(--sara-pink)] font-mono text-xs tracking-wider"
                  animate={{ opacity: [0.4, 0.9, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  TAP TO OPEN
                </motion.p>
                <p className="text-white/25 text-[11px] mt-1.5">A message from Ilyes</p>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card-glow p-4 sm:p-6 md:p-10 relative overflow-hidden">
              {/* Couple photo at top */}
              <motion.div
                className="mb-4 sm:mb-6 -mx-1 -mt-1 sm:-mx-2 sm:-mt-2 md:-mx-4 md:-mt-4 rounded-t-xl overflow-hidden relative"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <img
                  src="/images/sara-3.jpeg"
                  alt="Sara & Ilyes"
                  className="w-full h-24 sm:h-32 md:h-40 object-cover"
                  style={{ filter: 'brightness(0.6) saturate(0.8)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a1a] via-transparent to-transparent" />
                <div className="absolute bottom-2 left-3">
                  <span className="font-mono text-[9px] text-[var(--sara-pink)]/50 tracking-wider">SARA & ILYES</span>
                </div>
              </motion.div>

              {/* Decorative elements */}
              <div className="absolute top-3 right-3 text-[var(--sara-pink)]/10 text-3xl float-slow">&#9829;</div>
              <div className="absolute bottom-3 left-3 text-[var(--sara-pink)]/[0.06] text-2xl float-medium">&#10022;</div>

              {/* Scan line */}
              <div className="absolute inset-0 scan-line pointer-events-none" />

              {/* Letter content */}
              <div className="space-y-0.5 min-h-[300px] sm:min-h-[350px]">
                {messageLines.slice(0, visibleLines).map((line, i) => (
                  <motion.p
                    key={i}
                    className={`leading-relaxed ${
                      line === '' ? 'h-3' :
                      line === 'Dear Sara,' ? 'text-base sm:text-lg text-white font-semibold mb-2 sm:mb-3' :
                      line === 'Forever yours,' ? 'text-[var(--sara-pink)] font-semibold mt-3' :
                      line === 'Ilyes Mohammed' ? 'text-[var(--sara-pink)] text-base sm:text-lg font-bold tracking-wide' :
                      line.startsWith('Happy') || line.startsWith('I love you') ? 'text-[var(--sara-gold)] font-medium' :
                      line.startsWith('On your special day') ? 'text-[var(--sara-pink)]/70' :
                      'text-[11px] sm:text-xs md:text-sm text-white/55'
                    }`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {line}
                  </motion.p>
                ))}
                {visibleLines < messageLines.length && (
                  <span className="inline-block w-[1.5px] h-3.5 bg-[var(--sara-pink)] animate-pulse ml-0.5" />
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
