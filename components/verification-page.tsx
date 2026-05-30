'use client';

import { motion } from 'framer-motion';

interface VerificationPageProps {
  onYes: () => void;
  onNo: () => void;
}

export function VerificationPage({ onYes, onNo }: VerificationPageProps) {
  const handleYes = () => {
    setTimeout(onYes, 250);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fdeaf3] flex items-center justify-center p-3 sm:p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(255,192,219,0.7),transparent_28%),radial-gradient(circle_at_84%_78%,rgba(255,182,213,0.62),transparent_30%)]" />

      {[0, 1, 2, 3].map((item) => (
        <motion.div
          key={`balloon-${item}`}
          className={`absolute hidden sm:block h-24 w-20 rounded-[50%_50%_46%_46%] shadow-xl ${
            item % 2 === 0
              ? 'bg-gradient-to-br from-pink-200 via-pink-300 to-pink-500'
              : 'bg-gradient-to-br from-rose-100 via-fuchsia-200 to-pink-400'
          }`}
          style={{
            left: item === 0 ? '7%' : item === 2 ? '14%' : undefined,
            right: item === 1 ? '8%' : item === 3 ? '13%' : undefined,
            top: item < 2 ? '16%' : undefined,
            bottom: item >= 2 ? '14%' : undefined,
          }}
          animate={{ y: [0, -18, 0], rotate: [0, item % 2 === 0 ? 4 : -4, 0] }}
          transition={{ duration: 3.4 + item * 0.3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="absolute left-4 top-4 h-8 w-4 rounded-full bg-white/45 blur-[1px]" />
          <div className="absolute -bottom-3 left-1/2 h-4 w-5 -translate-x-1/2 rotate-45 bg-inherit" />
          <div className="absolute left-1/2 top-full h-24 w-px -translate-x-1/2 bg-pink-300/70" />
        </motion.div>
      ))}

      {Array.from({ length: 22 }).map((_, index) => (
        <motion.div
          key={`confetti-${index}`}
          className={`absolute h-2 w-5 rounded-sm opacity-65 ${
            index % 4 === 0
              ? 'bg-pink-400'
              : index % 4 === 1
                ? 'bg-fuchsia-300'
                : index % 4 === 2
                  ? 'bg-rose-300'
                  : 'bg-white'
          }`}
          style={{
            left: `${6 + ((index * 17) % 88)}%`,
            top: `${8 + ((index * 23) % 82)}%`,
          }}
          animate={{ y: [0, -10, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 2.6 + (index % 5) * 0.25, repeat: Infinity, delay: index * 0.06 }}
        />
      ))}

      {['🎉', '🎊', '🥳', '🎂', '✨', '💖'].map((emoji, index) => (
        <motion.div
          key={`emoji-${emoji}`}
          className="absolute hidden text-4xl drop-shadow-lg sm:block"
          style={{
            left: `${10 + ((index * 17) % 78)}%`,
            top: `${12 + ((index * 19) % 72)}%`,
          }}
          animate={{ y: [0, -18, 0], rotate: [0, index % 2 === 0 ? 10 : -10, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 2.8 + index * 0.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          {emoji}
        </motion.div>
      ))}

      <motion.section
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 w-full max-w-6xl min-h-[560px] px-6 py-16 sm:px-12 md:px-20 flex flex-col items-center justify-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="space-y-10"
        >
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 3, -3, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="text-7xl md:text-8xl"
          >
            🎂
          </motion.div>
          <p className="text-pink-700 text-4xl sm:text-5xl md:text-7xl font-black italic leading-tight tracking-normal">
            This site is special to Sonu,
          </p>
          <p className="text-pink-700 text-4xl sm:text-5xl md:text-7xl font-black italic leading-tight tracking-normal">
            are you Sonu?
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="mt-16 grid w-full max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-24"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleYes}
            className="mx-auto w-52 rounded-xl bg-white py-5 text-3xl font-black text-pink-500 shadow-lg transition-all"
          >
            YES
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onNo}
            className="mx-auto w-52 rounded-xl bg-white py-5 text-3xl font-black text-pink-500 shadow-lg transition-all"
          >
            NO
          </motion.button>
        </motion.div>
      </motion.section>
    </div>
  );
}
