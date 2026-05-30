'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { triggerBigConfetti } from '@/lib/confetti';

interface CakeCandlesPageProps {
  onContinue: () => void;
}

function BigBirthdayCake({ blown, onBlow }: { blown: boolean; onBlow: () => void }) {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      className="relative h-[28rem] w-[34rem] max-w-[92vw]"
    >
      <div className="absolute bottom-5 left-1/2 h-10 w-[76%] -translate-x-1/2 rounded-[50%] bg-pink-900/18 blur-xl" />

      <div className="absolute bottom-8 left-1/2 h-32 w-[78%] -translate-x-1/2 rounded-b-[3rem] rounded-t-[1.7rem] bg-gradient-to-b from-pink-200 via-pink-300 to-pink-400 shadow-2xl" />
      <div className="absolute bottom-[128px] left-[11%] h-20 w-[78%] rounded-b-[2.5rem] bg-white shadow-lg [clip-path:polygon(0_0,100%_0,100%_48%,95%_48%,91%_84%,86%_48%,80%_48%,75%_92%,69%_48%,62%_48%,58%_78%,52%_48%,46%_48%,42%_90%,36%_48%,30%_48%,25%_82%,20%_48%,14%_48%,9%_86%,4%_48%,0_48%)]" />

      <div className="absolute bottom-[162px] left-1/2 h-32 w-[64%] -translate-x-1/2 rounded-b-[2.8rem] rounded-t-[1.7rem] bg-gradient-to-b from-pink-100 via-pink-200 to-pink-300 shadow-xl" />
      <div className="absolute bottom-[258px] left-[18%] h-[72px] w-[64%] rounded-b-[2.2rem] bg-white shadow-lg [clip-path:polygon(0_0,100%_0,100%_54%,95%_54%,90%_88%,84%_54%,78%_54%,73%_95%,67%_54%,60%_54%,55%_83%,49%_54%,43%_54%,38%_92%,31%_54%,25%_54%,20%_86%,14%_54%,8%_54%,4%_80%,0_54%)]" />

      <div className="absolute bottom-[72px] left-1/2 h-8 w-[62%] -translate-x-1/2 rounded-full bg-pink-500/35" />
      <div className="absolute bottom-[190px] left-1/2 h-7 w-[48%] -translate-x-1/2 rounded-full bg-pink-400/25" />

      {[0, 1, 2, 3, 4, 5, 6].map((item) => (
        <div key={item} className="absolute bottom-[318px]" style={{ left: `${25 + item * 8.3}%` }}>
          <div className="h-[72px] w-4 rounded-sm bg-gradient-to-b from-rose-300 via-pink-400 to-rose-500 shadow-md" />
          <div className="absolute left-1/2 top-2 h-12 w-px -translate-x-1/2 bg-white/65" />
          <AnimatePresence>
            {!blown && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [1, 1.18, 0.9, 1], opacity: 1, y: [0, -4, 0] }}
                exit={{ scale: 0, opacity: 0, y: -18 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-9 left-1/2 h-9 w-7 -translate-x-1/2 rounded-full bg-gradient-to-b from-yellow-100 via-yellow-300 to-orange-500 shadow-[0_0_24px_rgba(251,191,36,0.9)]"
              />
            )}
          </AnimatePresence>
        </div>
      ))}

      <motion.button
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        onClick={onBlow}
        disabled={blown}
        className="absolute bottom-[132px] left-1/2 -translate-x-1/2 rounded-full bg-pink-500 px-10 py-3 text-xl font-black text-white shadow-xl disabled:opacity-70"
      >
        BLOW
      </motion.button>

      {blown && (
        <motion.p
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="absolute left-0 right-0 top-0 text-center text-4xl font-black italic text-pink-700"
        >
          Wish made!
        </motion.p>
      )}
    </motion.div>
  );
}

export function CakeCandlesPage({ onContinue }: CakeCandlesPageProps) {
  const [blown, setBlown] = useState(false);

  const blowCandles = () => {
    setBlown(true);
    triggerBigConfetti();
    setTimeout(onContinue, 1800);
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#ffe7f1] px-4 py-10 flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(244,114,182,0.28),transparent_30%),radial-gradient(circle_at_82%_72%,rgba(236,72,153,0.2),transparent_30%)]" />

      {Array.from({ length: 24 }).map((_, index) => (
        <motion.div
          key={`cake-confetti-${index}`}
          className={`absolute h-2 w-5 rounded-sm opacity-70 ${
            index % 4 === 0 ? 'bg-pink-400' : index % 4 === 1 ? 'bg-fuchsia-300' : index % 4 === 2 ? 'bg-rose-300' : 'bg-white'
          }`}
          style={{ left: `${5 + ((index * 13) % 90)}%`, top: `${8 + ((index * 19) % 84)}%` }}
          animate={{ y: [0, -10, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 2.5 + (index % 6) * 0.2, repeat: Infinity, delay: index * 0.04 }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75 }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <h1 className="mb-5 text-5xl md:text-7xl font-black text-white" style={{ textShadow: '5px 5px 0 rgba(219,39,119,0.3)' }}>
          Make a wish
        </h1>
        <BigBirthdayCake blown={blown} onBlow={blowCandles} />
      </motion.div>
    </section>
  );
}
