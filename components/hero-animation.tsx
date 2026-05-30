'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { triggerBigConfetti } from '@/lib/confetti';

const cheerful = ['🎉', '🎊', '🥳', '🎂', '✨', '💖', '🎈', '🍰'];

function ComicWord({ children, delay, className = '' }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -180, scale: 0.82, rotate: -4 }}
      animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
      transition={{ delay, duration: 0.85, ease: [0.34, 1.56, 0.64, 1] }}
      className={`font-black leading-[0.9] tracking-normal text-[5rem] sm:text-[7rem] md:text-[9rem] lg:text-[11.5rem] xl:text-[13rem] ${className}`}
      style={{ WebkitTextStroke: '4px #191919', textShadow: '12px 12px 0 rgba(219,39,119,0.22)' }}
    >
      {children}
    </motion.div>
  );
}

export function HeroAnimation() {
  useEffect(() => {
    triggerBigConfetti();
    const first = setTimeout(() => triggerBigConfetti(), 900);
    const second = setTimeout(() => triggerBigConfetti(), 1800);
    return () => {
      clearTimeout(first);
      clearTimeout(second);
    };
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#ffe7f1] px-5 py-20">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.65)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.65)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(244,114,182,0.32),transparent_30%),radial-gradient(circle_at_86%_70%,rgba(236,72,153,0.22),transparent_32%)]" />

      {Array.from({ length: 30 }).map((_, index) => (
        <motion.div
          key={index}
          className={`absolute h-2 w-5 rounded-sm opacity-70 ${
            index % 4 === 0 ? 'bg-pink-400' : index % 4 === 1 ? 'bg-fuchsia-300' : index % 4 === 2 ? 'bg-rose-300' : 'bg-white'
          }`}
          style={{ left: `${4 + ((index * 17) % 92)}%`, top: `${6 + ((index * 23) % 86)}%` }}
          animate={{ y: [0, -14, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 2.6 + (index % 5) * 0.25, repeat: Infinity, delay: index * 0.05 }}
        />
      ))}

      {cheerful.map((emoji, index) => (
        <motion.div
          key={emoji}
          className="absolute hidden text-4xl drop-shadow-lg sm:block"
          style={{ left: `${8 + ((index * 14) % 84)}%`, top: `${10 + ((index * 21) % 76)}%` }}
          animate={{ y: [0, -20, 0], rotate: [0, index % 2 === 0 ? 12 : -12, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 2.8 + index * 0.16, repeat: Infinity, ease: 'easeInOut' }}
        >
          {emoji}
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-10rem)] w-full max-w-[95%] grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 text-xl md:text-2xl font-black uppercase tracking-[0.28em] text-pink-600"
          >
            Made only for Sonuu
          </motion.p>

          <div className="space-y-3">
            <ComicWord className="text-white" delay={0.1}>Happy</ComicWord>
            <ComicWord className="text-rose-500" delay={0.48}>Birthday</ComicWord>
            <ComicWord className="text-white" delay={0.86}>Sonuu</ComicWord>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.7 }}
            className="mt-12 max-w-4xl text-2xl font-extrabold italic leading-relaxed text-pink-700 md:text-3xl lg:text-4xl"
          >
            A full birthday world with memories, surprises, gifts, and one very special smile.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 100, rotate: 7, scale: 0.85 }}
          animate={{ opacity: 1, x: 0, rotate: 4, scale: 1 }}
          transition={{ delay: 0.45, duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
          className="mx-auto w-full max-w-lg lg:max-w-xl"
        >
          <motion.div
            animate={{ y: [0, -16, 0], rotate: [4, 1, 4] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative bg-white p-6 pb-20 shadow-[0_30px_70px_rgba(190,24,93,0.3)]"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-pink-100">
              <Image src="/user-photo3.jpg" alt="Sonuu birthday polaroid" fill className="object-cover" priority />
            </div>
            <p className="absolute bottom-6 left-0 right-0 text-center text-2xl md:text-3xl font-black italic text-pink-600">
              Sonuu&apos;s birthday smile
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
