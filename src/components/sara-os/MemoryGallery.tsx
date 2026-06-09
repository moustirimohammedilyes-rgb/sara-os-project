'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getSoundEffects } from '@/lib/soundEffects';

interface Memory {
  id: number;
  title: string;
  caption: string;
  image: string;
  color: string;
}

const memories: Memory[] = [
  {
    id: 1,
    title: 'Day One',
    caption: 'The beginning of an extraordinary journey',
    image: '/images/sara-2.jpeg',
    color: 'var(--sara-cyan)',
  },
  {
    id: 2,
    title: 'Campus Life',
    caption: 'Where knowledge met friendship',
    image: '/images/sara-4.jpeg',
    color: 'var(--sara-purple)',
  },
  {
    id: 3,
    title: 'Cherished Moments',
    caption: 'The little things that make life beautiful',
    image: '/images/sara-1.jpeg',
    color: 'var(--sara-gold)',
  },
  {
    id: 4,
    title: 'Together Forever',
    caption: 'Two hearts, one beautiful journey',
    image: '/images/sara-3.jpeg',
    color: 'var(--sara-pink)',
  },
];

export default function MemoryGallery() {
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const sfx = getSoundEffects();

  return (
    <section className="section-container">
      <div className="absolute inset-0 bg-ambient-purple" />

      <div className="relative z-10 w-full max-w-3xl">
        {/* Section header */}
        <motion.div
          className="text-center mb-8 sm:mb-12 md:mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-tag text-[var(--sara-purple)]">SECTION 04</p>
          <h2 className="section-title text-white">
            MEMORY <span className="text-[var(--sara-purple)]">GALLERY</span>
          </h2>
          <p className="section-subtitle">CAPTURED MOMENTS</p>
        </motion.div>

        {/* Gallery grid - 2x2 */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              className="relative aspect-square cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              onClick={() => {
                setSelectedMemory(memory);
                sfx.playTransition();
              }}
              onMouseEnter={() => {
                setHoveredId(memory.id);
                sfx.playKeyClick();
              }}
              onMouseLeave={() => setHoveredId(null)}
            >
              <motion.div
                className="absolute inset-0 glass-card overflow-hidden"
                animate={{
                  scale: hoveredId === memory.id ? 1.03 : 1,
                  borderColor: hoveredId === memory.id ? `${memory.color}40` : 'rgba(0, 240, 255, 0)',
                }}
                transition={{ duration: 0.25 }}
              >
                {/* Real image */}
                <img
                  src={memory.image}
                  alt={memory.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ filter: hoveredId === memory.id ? 'brightness(1.1)' : 'brightness(0.7)', transition: 'filter 0.3s ease' }}
                />

                {/* Dark overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

                {/* Scan line effect on hover */}
                {hoveredId === memory.id && (
                  <div className="absolute inset-0 scan-line pointer-events-none" />
                )}

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-5">
                  <h3 className="text-xs sm:text-sm md:text-base font-bold text-white">{memory.title}</h3>
                  <p className="text-[9px] sm:text-[10px] md:text-xs text-white/55 mt-0.5 sm:mt-1">{memory.caption}</p>
                </div>

                {/* Corner accent */}
                <div
                  className="absolute top-2 right-2 w-4 h-4 border-t border-r"
                  style={{ borderColor: `${memory.color}30` }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Photo count */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="font-mono text-[10px] text-white/20 tracking-wider">
            {memories.length} MEMORIES CAPTURED
          </p>
        </motion.div>
      </div>

      {/* Fullscreen viewer */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setSelectedMemory(null);
              sfx.playTransition();
            }}
          >
            <motion.div
              className="relative w-[85vw] max-w-md aspect-square glass-card-glow overflow-hidden"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Real image */}
              <img
                src={selectedMemory.image}
                alt={selectedMemory.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-1">{selectedMemory.title}</h3>
                <p className="text-xs md:text-sm text-white/50">{selectedMemory.caption}</p>
              </div>

              {/* Close button */}
              <button
                className="absolute top-3 right-3 w-8 h-8 rounded-full glass-card flex items-center justify-center text-white/50 hover:text-white/90 transition-colors text-sm"
                onClick={() => {
                  setSelectedMemory(null);
                  sfx.playTransition();
                }}
              >
                &#10005;
              </button>

              {/* Navigation arrows */}
              <div className="absolute top-1/2 -translate-y-1/2 left-3 right-3 flex justify-between pointer-events-none">
                <button
                  className="pointer-events-auto w-8 h-8 rounded-full glass-card flex items-center justify-center text-white/40 hover:text-white/80 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    const currentIndex = memories.findIndex(m => m.id === selectedMemory.id);
                    const prevIndex = currentIndex > 0 ? currentIndex - 1 : memories.length - 1;
                    setSelectedMemory(memories[prevIndex]);
                    sfx.playKeyClick();
                  }}
                >
                  &#8249;
                </button>
                <button
                  className="pointer-events-auto w-8 h-8 rounded-full glass-card flex items-center justify-center text-white/40 hover:text-white/80 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    const currentIndex = memories.findIndex(m => m.id === selectedMemory.id);
                    const nextIndex = currentIndex < memories.length - 1 ? currentIndex + 1 : 0;
                    setSelectedMemory(memories[nextIndex]);
                    sfx.playKeyClick();
                  }}
                >
                  &#8250;
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
