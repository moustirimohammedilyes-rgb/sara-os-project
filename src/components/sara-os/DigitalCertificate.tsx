'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { getSoundEffects } from '@/lib/soundEffects';

export default function DigitalCertificate() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const certificateRef = useRef<HTMLDivElement>(null);
  const sfx = getSoundEffects();

  const handleReveal = () => {
    setIsRevealed(true);
    sfx.playAchievementUnlock();
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    sfx.playTransition();

    try {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`<!DOCTYPE html>
<html>
<head>
  <title>Certificate of Achievement - Sara Laaradj</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { display: flex; align-items: center; justify-content: center; min-height: 100vh; background: #000; font-family: Georgia, 'Times New Roman', serif; }
    .certificate { width: 800px; height: 600px; background: linear-gradient(135deg, #0a0a0a, #1a1a2e); border: 3px solid #fbbf24; position: relative; padding: 60px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
    .corner { position: absolute; width: 40px; height: 40px; border-color: #fbbf24; border-style: solid; }
    .corner-tl { top: 15px; left: 15px; border-width: 2px 0 0 2px; }
    .corner-tr { top: 15px; right: 15px; border-width: 2px 2px 0 0; }
    .corner-bl { bottom: 15px; left: 15px; border-width: 0 0 2px 2px; }
    .corner-br { bottom: 15px; right: 15px; border-width: 0 2px 2px 0; }
    .seal { width: 80px; height: 80px; border: 2px solid #fbbf24; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 20px; }
    .seal-text { font-size: 10px; color: #fbbf24; letter-spacing: 2px; }
    .title { font-size: 12px; letter-spacing: 8px; color: #fbbf24; text-transform: uppercase; margin-bottom: 15px; }
    .awarded { font-size: 14px; color: #94a3b8; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 10px; }
    .name { font-size: 32px; color: #fff; margin-bottom: 25px; font-style: italic; }
    .desc { font-size: 14px; color: #94a3b8; line-height: 1.8; max-width: 500px; margin-bottom: 40px; }
    .divider { width: 100px; height: 1px; background: #fbbf24; margin: 20px auto; }
    .signature { font-size: 12px; color: #fbbf24; letter-spacing: 2px; }
    .date { font-size: 11px; color: #475569; margin-top: 15px; letter-spacing: 2px; }
  </style>
</head>
<body>
  <div class="certificate">
    <div class="corner corner-tl"></div>
    <div class="corner corner-tr"></div>
    <div class="corner corner-bl"></div>
    <div class="corner corner-br"></div>
    <div class="seal"><div class="seal-text">VERIFIED</div></div>
    <div class="title">Certificate of Achievement</div>
    <div class="divider"></div>
    <div class="awarded">Awarded to</div>
    <div class="name">Sara Laaradj</div>
    <div class="desc">For successfully completing her Master's Degree<br/>and demonstrating dedication, perseverance, and excellence<br/>throughout her academic journey.</div>
    <div class="divider"></div>
    <div class="signature">Created with love by Ilyes Mohammed</div>
    <div class="date">June 10, 2026</div>
  </div>
</body>
</html>`);
        printWindow.document.close();
        setTimeout(() => printWindow.print(), 500);
      }
    } catch (error) {
      console.error('Download failed:', error);
    }

    setTimeout(() => setIsDownloading(false), 2000);
  };

  return (
    <section className="section-container">
      <div className="absolute inset-0 bg-ambient-gold" />

      <div className="relative z-10 w-full max-w-2xl">
        {/* Section header */}
        <motion.div
          className="text-center mb-8 sm:mb-10 md:mb-14"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-tag text-[var(--sara-gold)]">SECTION 06</p>
          <h2 className="section-title text-white">
            DIGITAL <span className="text-[var(--sara-gold)]">CERTIFICATE</span>
          </h2>
        </motion.div>

        {!isRevealed ? (
          <motion.div
            className="text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.button
              className="glass-card-glow px-8 py-4 text-[var(--sara-gold)] font-mono text-sm tracking-wider hover:bg-[var(--sara-gold)]/5 transition-colors"
              onClick={handleReveal}
              whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(251,191,36,0.2)' }}
              whileTap={{ scale: 0.96 }}
            >
              REVEAL CERTIFICATE
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            ref={certificateRef}
            className="relative"
            initial={{ opacity: 0, scale: 0.85, rotateY: -20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ type: 'spring', duration: 0.9 }}
          >
            {/* Outer glow */}
            <motion.div
              className="absolute -inset-3 rounded-2xl blur-xl"
              style={{ backgroundColor: 'rgba(251, 191, 36, 0.12)' }}
              animate={{ opacity: [0.08, 0.18, 0.08] }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Certificate */}
            <div className="relative glass-card certificate-border p-4 sm:p-6 md:p-10 text-center overflow-hidden">
              {/* Decorative corners */}
              <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 w-5 h-5 sm:w-7 sm:h-7 border-l-2 border-t-2 border-[var(--sara-gold)]/50" />
              <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 w-5 h-5 sm:w-7 sm:h-7 border-r-2 border-t-2 border-[var(--sara-gold)]/50" />
              <div className="absolute bottom-2 left-2 sm:bottom-2.5 sm:left-2.5 w-5 h-5 sm:w-7 sm:h-7 border-l-2 border-b-2 border-[var(--sara-gold)]/50" />
              <div className="absolute bottom-2 right-2 sm:bottom-2.5 sm:right-2.5 w-5 h-5 sm:w-7 sm:h-7 border-r-2 border-b-2 border-[var(--sara-gold)]/50" />

              {/* Inner border */}
              <div className="absolute inset-3 sm:inset-5 border border-[var(--sara-gold)]/15 rounded-lg pointer-events-none" />

              {/* Seal */}
              <motion.div
                className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-5 rounded-full border-2 border-[var(--sara-gold)]/50 flex items-center justify-center relative"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              >
                <div className="absolute inset-1.5 rounded-full border border-dashed border-[var(--sara-gold)]/20" />
                <span className="font-mono text-[9px] text-[var(--sara-gold)]/70 tracking-wider">VERIFIED</span>
              </motion.div>

              {/* Title */}
              <p className="font-mono text-[8px] sm:text-[9px] text-[var(--sara-gold)]/50 tracking-[0.35em] sm:tracking-[0.5em] mb-3 sm:mb-4">
                CERTIFICATE OF ACHIEVEMENT
              </p>

              <div className="divider-gold" style={{ maxWidth: '100px' }} />

              <p className="font-mono text-[10px] text-white/35 tracking-[0.3em] mb-2">AWARDED TO</p>

              <motion.h3
                className="text-xl sm:text-2xl md:text-4xl font-bold text-white italic mb-3 sm:mb-5"
                initial={{ opacity: 0, letterSpacing: '0.2em' }}
                animate={{ opacity: 1, letterSpacing: '0.03em' }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                Sara Laaradj
              </motion.h3>

              <motion.p
                className="text-[11px] sm:text-xs text-white/45 leading-relaxed max-w-sm mx-auto mb-4 sm:mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                For successfully completing her Master&apos;s Degree
                and demonstrating dedication, perseverance, and excellence
                throughout her academic journey.
              </motion.p>

              <div className="divider-gold" style={{ maxWidth: '80px' }} />

              <motion.div
                className="space-y-1.5 mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <p className="font-mono text-[9px] text-[var(--sara-gold)]/50 tracking-wider">
                  CREATED WITH LOVE BY ILYES MOHAMMED
                </p>
                <p className="font-mono text-[9px] text-white/20 tracking-wider">
                  JUNE 10, 2026
                </p>
              </motion.div>
            </div>

            {/* Download button */}
            <motion.div
              className="mt-4 sm:mt-6 text-center"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <motion.button
                className="glass-card-glow px-4 py-2 sm:px-5 sm:py-2.5 text-[var(--sara-gold)] font-mono text-[10px] sm:text-[11px] tracking-wider hover:bg-[var(--sara-gold)]/5 transition-colors inline-flex items-center gap-2"
                onClick={handleDownload}
                whileHover={{ scale: 1.04, boxShadow: '0 0 20px rgba(251,191,36,0.2)' }}
                whileTap={{ scale: 0.96 }}
                disabled={isDownloading}
              >
                {isDownloading ? (
                  <>
                    <div className="w-3.5 h-3.5 border border-[var(--sara-gold)] border-t-transparent rounded-full animate-spin" />
                    GENERATING...
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    DOWNLOAD AS PDF
                  </>
                )}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
