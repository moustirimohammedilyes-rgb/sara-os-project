'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { getSoundEffects } from '@/lib/soundEffects';

interface Achievement {
  title: string;
  description: string;
  icon: string;
  color: string;
  glowColor: string;
  gradient: string;
}

const achievements: Achievement[] = [
  {
    title: 'Persistence',
    description: 'Never giving up, always pushing forward through every obstacle and challenge that stands in the way.',
    icon: '◆',
    color: 'var(--sara-cyan)',
    glowColor: 'rgba(0, 240, 255, 0.3)',
    gradient: 'from-cyan-500/10 to-blue-500/5',
  },
  {
    title: 'Discipline',
    description: 'Consistent dedication to goals, unwavering focus and an unbreakable commitment to excellence.',
    icon: '▣',
    color: 'var(--sara-purple)',
    glowColor: 'rgba(168, 85, 247, 0.3)',
    gradient: 'from-purple-500/10 to-violet-500/5',
  },
  {
    title: 'Courage',
    description: 'Facing challenges head-on with bravery, standing tall when others would step back.',
    icon: '◈',
    color: 'var(--sara-pink)',
    glowColor: 'rgba(236, 72, 153, 0.3)',
    gradient: 'from-pink-500/10 to-rose-500/5',
  },
  {
    title: 'Dedication',
    description: 'Complete devotion to excellence, giving everything to the journey without hesitation.',
    icon: '★',
    color: 'var(--sara-gold)',
    glowColor: 'rgba(251, 191, 36, 0.3)',
    gradient: 'from-amber-500/10 to-yellow-500/5',
  },
  {
    title: 'Success',
    description: 'The culmination of effort, the reward for never settling for anything less than the best.',
    icon: '♛',
    color: 'var(--sara-green)',
    glowColor: 'rgba(52, 211, 153, 0.3)',
    gradient: 'from-emerald-500/10 to-teal-500/5',
  },
  {
    title: "Master's Degree",
    description: 'The ultimate proof of academic excellence and intellectual mastery — the crown achievement.',
    icon: '🎓',
    color: 'var(--sara-gold)',
    glowColor: 'rgba(251, 191, 36, 0.4)',
    gradient: 'from-amber-500/15 to-orange-500/5',
  },
];

export default function AchievementChamber() {
  const [revealedCards, setRevealedCards] = useState<Set<number>>(new Set());
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const sfx = getSoundEffects();
  const hasPlayed = useRef(false);

  useEffect(() => {
    if (hasPlayed.current) return;
    hasPlayed.current = true;

    const revealCards = async () => {
      for (let i = 0; i < achievements.length; i++) {
        await new Promise(r => setTimeout(r, 350));
        setRevealedCards(prev => new Set([...prev, i]));
        sfx.playAchievementUnlock();
      }
    };

    const timer = setTimeout(revealCards, 500);
    return () => clearTimeout(timer);
  }, [sfx]);

  return (
    <section className="section-container">
      <div className="absolute inset-0 bg-ambient-pink" />
      <div className="absolute inset-0 hex-grid opacity-[0.04]" />

      <div className="relative z-10 w-full max-w-5xl">
        {/* Section header */}
        <motion.div
          className="text-center mb-8 sm:mb-12 md:mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-tag text-[var(--sara-pink)]">SECTION 03</p>
          <h2 className="section-title text-white">
            ACHIEVEMENT <span className="text-[var(--sara-pink)]">CHAMBER</span>
          </h2>
          <p className="section-subtitle">UNLOCKED QUALITIES & SKILLS</p>
        </motion.div>

        {/* Achievement grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 md:gap-6">
          {achievements.map((achievement, index) => {
            const isRevealed = revealedCards.has(index);
            const isHovered = hoveredCard === index;

            return (
              <motion.div
                key={index}
                className="relative group"
                initial={{ opacity: 0, y: 30 }}
                animate={isRevealed ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
                onMouseEnter={() => {
                  setHoveredCard(index);
                  sfx.playKeyClick();
                }}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Glow behind card */}
                {isRevealed && (
                  <motion.div
                    className="absolute -inset-1 rounded-2xl blur-xl"
                    style={{ backgroundColor: achievement.glowColor }}
                    animate={{ opacity: isHovered ? 0.35 : 0.1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}

                {/* Card */}
                <motion.div
                  className={`relative glass-card p-3.5 sm:p-6 h-full cursor-pointer bg-gradient-to-br ${achievement.gradient}`}
                  animate={isHovered ? { scale: 1.03, y: -5 } : { scale: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Icon */}
                  <motion.div
                    className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl flex items-center justify-center mb-2 sm:mb-4"
                    style={{
                      border: `1px solid ${achievement.color}30`,
                      background: `${achievement.glowColor.replace('0.3', '0.08')}`,
                    }}
                    animate={isHovered ? {
                      boxShadow: `0 0 20px ${achievement.glowColor}`,
                      borderColor: `${achievement.color}60`,
                    } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="text-lg sm:text-2xl" style={{ color: achievement.color }}>
                      {achievement.icon}
                    </span>
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xs sm:text-base font-bold mb-1 sm:mb-2" style={{ color: achievement.color }}>
                    {achievement.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[10px] sm:text-xs text-white/45 leading-relaxed">
                    {achievement.description}
                  </p>

                  {/* Bottom bar */}
                  <div className="mt-4 pt-3 border-t border-white/[0.04] flex items-center justify-between">
                    <span className="font-mono text-[9px] text-white/15 tracking-wider">UNLOCKED</span>
                    <motion.div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: achievement.color }}
                      animate={isHovered ? {
                        boxShadow: `0 0 8px ${achievement.glowColor}`,
                      } : {}}
                    />
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Total count */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: achievements.length * 0.35 + 0.8 }}
        >
          <p className="font-mono text-xs text-white/20">
            {revealedCards.size}/{achievements.length} ACHIEVEMENTS UNLOCKED
          </p>
        </motion.div>
      </div>
    </section>
  );
}
