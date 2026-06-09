'use client';

import { motion } from 'framer-motion';

interface NavigationDotsProps {
  sections: string[];
  currentSection: number;
  onNavigate: (index: number) => void;
}

const sectionColors = [
  'var(--sara-cyan)',
  'var(--sara-cyan)',
  'var(--sara-purple)',
  'var(--sara-pink)',
  'var(--sara-gold)',
  'var(--sara-gold)',
  'var(--sara-pink)',
  'var(--sara-gold)',
];

export default function NavigationDots({ sections, currentSection, onNavigate }: NavigationDotsProps) {
  return (
    <div className="fixed right-2 sm:right-3 md:right-8 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-2 sm:gap-2.5 md:gap-3">
      {sections.map((label, index) => (
        <motion.button
          key={index}
          className="group relative flex items-center justify-end min-h-[32px] min-w-[32px]"
          onClick={() => onNavigate(index)}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
        >
          {/* Label tooltip */}
          <motion.span
            className="absolute right-7 whitespace-nowrap font-mono text-[10px] tracking-wider opacity-0 group-hover:opacity-100 transition-opacity px-2 py-1 rounded glass-card hidden sm:block"
            style={{ color: sectionColors[index] }}
          >
            {label}
          </motion.span>

          {/* Dot */}
          <motion.div
            className="rounded-full"
            style={{
              width: currentSection === index ? 10 : 6,
              height: currentSection === index ? 10 : 6,
              backgroundColor: currentSection === index ? sectionColors[index] : 'rgba(255,255,255,0.2)',
              boxShadow: currentSection === index ? `0 0 10px ${sectionColors[index]}` : 'none',
            }}
            animate={currentSection === index ? {
              scale: [1, 1.3, 1],
            } : {}}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </motion.button>
      ))}
    </div>
  );
}
