'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { getSoundEffects } from '@/lib/soundEffects';

interface Milestone {
  year: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  gradient: string;
}

const milestones: Milestone[] = [
  {
    year: '2002',
    title: 'Genesis',
    description: 'Sara Laaradj enters the world — a star is born on June 10th, destined for greatness.',
    icon: '✦',
    color: 'var(--sara-cyan)',
    gradient: 'from-cyan-500/10 to-blue-500/5',
  },
  {
    year: '2008',
    title: 'First Steps in Knowledge',
    description: 'Beginning the educational journey, discovering the joy of learning and boundless curiosity.',
    icon: '◈',
    color: 'var(--sara-purple)',
    gradient: 'from-purple-500/10 to-violet-500/5',
  },
  {
    year: '2014',
    title: 'Growth Phase',
    description: 'Developing passions, building character, and embracing challenges that shape the future.',
    icon: '◇',
    color: 'var(--sara-pink)',
    gradient: 'from-pink-500/10 to-rose-500/5',
  },
  {
    year: '2020',
    title: "Bachelor's Journey Begins",
    description: 'Entering university life — a new chapter of academic excellence and personal discovery unfolds.',
    icon: '♢',
    color: 'var(--sara-cyan)',
    gradient: 'from-cyan-500/10 to-teal-500/5',
  },
  {
    year: '2023',
    title: "Bachelor's Degree Achieved",
    description: 'First major academic milestone conquered. A testament to dedication, resilience, and hard work.',
    icon: '★',
    color: 'var(--sara-purple)',
    gradient: 'from-purple-500/10 to-indigo-500/5',
  },
  {
    year: '2023',
    title: "Master's Quest Initiated",
    description: 'Rising to the next challenge. The pursuit of deeper knowledge and greater expertise begins.',
    icon: '⬡',
    color: 'var(--sara-gold)',
    gradient: 'from-amber-500/10 to-yellow-500/5',
  },
  {
    year: '2026',
    title: "Master's Degree Completed",
    description: 'The ultimate academic achievement unlocked. A journey of perseverance reaches its summit.',
    icon: '♛',
    color: 'var(--sara-gold)',
    gradient: 'from-amber-500/15 to-orange-500/5',
  },
];

export default function TimelineJourney() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const [showAchievement, setShowAchievement] = useState(false);
  const sfx = getSoundEffects();
  const hasPlayed = useRef(false);

  useEffect(() => {
    if (hasPlayed.current) return;
    hasPlayed.current = true;

    const revealItems = async () => {
      for (let i = 0; i < milestones.length; i++) {
        await new Promise(r => setTimeout(r, 400));
        setVisibleItems(prev => new Set([...prev, i]));
        sfx.playScanBeep();
      }
      await new Promise(r => setTimeout(r, 700));
      setShowAchievement(true);
      sfx.playAchievementUnlock();
    };

    const timer = setTimeout(revealItems, 600);
    return () => clearTimeout(timer);
  }, [sfx]);

  return (
    <section className="section-container">
      <div className="absolute inset-0 bg-ambient-purple" />
      <div className="absolute inset-0 hex-grid opacity-[0.04]" />

      <div className="relative z-10 w-full max-w-3xl">
        {/* Section header */}
        <motion.div
          className="text-center mb-8 sm:mb-12 md:mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-tag text-[var(--sara-purple)]">SECTION 02</p>
          <h2 className="section-title text-white">
            TIMELINE <span className="text-[var(--sara-purple)]">JOURNEY</span>
          </h2>
          <p className="section-subtitle">ACADEMIC MILESTONE TRACKER</p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Central line */}
          <div className="absolute left-[18px] md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[var(--sara-cyan)]/20 via-[var(--sara-purple)]/20 to-[var(--sara-gold)]/30 md:-translate-x-[0.5px]" />

          {/* Milestones */}
          <div className="space-y-6 sm:space-y-8 md:space-y-12">
            {milestones.map((milestone, index) => {
              const isVisible = visibleItems.has(index);
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  className={`relative flex items-start gap-4 md:gap-0 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Content */}
                  <div className={`flex-1 pl-10 sm:pl-12 md:pl-0 ${isLeft ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'}`}>
                    <motion.div
                      className={`glass-card p-3.5 sm:p-5 md:p-6 bg-gradient-to-br ${milestone.gradient}`}
                      animate={isVisible ? {
                        borderColor: [`${milestone.color}15`, `${milestone.color}25`, `${milestone.color}15`],
                      } : {}}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <span className="font-mono text-xs tracking-wider" style={{ color: milestone.color }}>
                        {milestone.year}
                      </span>
                      <h3 className="text-sm sm:text-base md:text-lg font-bold text-white mt-1">{milestone.title}</h3>
                      <p className="text-[11px] sm:text-xs md:text-sm text-white/45 mt-1.5 sm:mt-2 leading-relaxed">{milestone.description}</p>
                    </motion.div>
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-[18px] md:left-1/2 md:-translate-x-1/2 z-10">
                    <motion.div
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center text-[11px] sm:text-sm"
                      style={{
                        borderColor: `${milestone.color}60`,
                        backgroundColor: isVisible ? milestone.color : 'transparent',
                        color: isVisible ? '#000' : milestone.color,
                        boxShadow: isVisible ? `0 0 12px ${milestone.color}40` : 'none',
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {milestone.icon}
                    </motion.div>
                  </div>

                  {/* Spacer */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Achievement Unlocked */}
        {showAchievement && (
          <motion.div
            className="mt-8 sm:mt-12 md:mt-16 text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', duration: 0.7 }}
          >
            <div className="glass-card-glow inline-block px-5 py-4 sm:px-8 sm:py-6 md:px-12 md:py-8">
              <motion.div
                animate={{
                  textShadow: ['0 0 8px rgba(251,191,36,0.2)', '0 0 25px rgba(251,191,36,0.5)', '0 0 8px rgba(251,191,36,0.2)']
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <p className="font-mono text-[10px] text-[var(--sara-gold)]/50 tracking-[0.3em] mb-2">
                  ACHIEVEMENT
                </p>
                <p className="text-xl md:text-3xl font-bold text-[var(--sara-gold)] glow-text-gold">
                  MASTER&apos;S DEGREE COMPLETED
                </p>
              </motion.div>
              <motion.div
                className="mt-3 flex items-center justify-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--sara-gold)] pulse-ring" />
                <span className="font-mono text-xs text-[var(--sara-gold)]/70">UNLOCKED</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
