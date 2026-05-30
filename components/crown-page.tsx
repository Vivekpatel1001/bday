'use client';

import { motion } from 'framer-motion';

interface CrownPageProps {
  onContinue: () => void;
}

const balloons = [
  { left: '7%', top: '14%', color: 'from-pink-200 via-pink-300 to-pink-500' },
  { right: '8%', top: '17%', color: 'from-rose-100 via-fuchsia-200 to-pink-400' },
  { left: '11%', bottom: '12%', color: 'from-purple-100 via-pink-200 to-pink-400' },
  { right: '12%', bottom: '11%', color: 'from-yellow-100 via-pink-200 to-rose-300' },
];

const cheerful = ['🎉', '🎊', '🥳', '🎂', '✨', '💖', '🎈', '🍰'];

function BigQueenCrown() {
  return (
    <motion.svg
      viewBox="0 0 520 250"
      role="img"
      aria-label="Rose gold tiara crown"
      animate={{ y: [0, -14, 0], rotate: [0, 2, -2, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      className="h-72 w-[34rem] max-w-[88vw] drop-shadow-[0_28px_42px_rgba(190,24,93,0.24)]"
    >
      <defs>
        <linearGradient id="tiaraGold" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#fff8e6" />
          <stop offset="30%" stopColor="#e9c8a7" />
          <stop offset="58%" stopColor="#b87658" />
          <stop offset="100%" stopColor="#fff1d6" />
        </linearGradient>
        <linearGradient id="tiaraShine" x1="0" x2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="stone" cx="35%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#f8eadf" />
          <stop offset="100%" stopColor="#b9826b" />
        </radialGradient>
      </defs>

      <ellipse cx="260" cy="199" rx="196" ry="30" fill="none" stroke="url(#tiaraGold)" strokeWidth="10" />
      <ellipse cx="260" cy="199" rx="158" ry="18" fill="none" stroke="#fff2e6" strokeOpacity="0.8" strokeWidth="3" />
      <path
        d="M68 190 C118 128 150 94 178 152 C215 72 235 42 260 132 C285 42 305 72 342 152 C370 94 402 128 452 190"
        fill="none"
        stroke="url(#tiaraGold)"
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M86 185 C134 158 165 166 198 180 C238 150 282 150 322 180 C355 166 386 158 434 185"
        fill="none"
        stroke="#fff4e8"
        strokeOpacity="0.75"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {[82, 128, 178, 220, 260, 300, 342, 392, 438].map((cx, index) => (
        <circle key={`base-${cx}`} cx={cx} cy={190 - (index % 2) * 10} r={8} fill="url(#stone)" stroke="#b8755e" strokeWidth="2" />
      ))}
      {[150, 188, 224, 260, 296, 332, 370].map((cx, index) => (
        <circle key={`inner-${cx}`} cx={cx} cy={164 - (index % 2) * 12} r={6} fill="#fffaf4" stroke="#c9977e" strokeWidth="1.6" />
      ))}

      <circle cx="68" cy="190" r="13" fill="url(#stone)" stroke="#b8755e" strokeWidth="3" />
      <circle cx="178" cy="148" r="13" fill="url(#stone)" stroke="#b8755e" strokeWidth="3" />
      <circle cx="260" cy="130" r="15" fill="url(#stone)" stroke="#b8755e" strokeWidth="3" />
      <circle cx="342" cy="148" r="13" fill="url(#stone)" stroke="#b8755e" strokeWidth="3" />
      <circle cx="452" cy="190" r="13" fill="url(#stone)" stroke="#b8755e" strokeWidth="3" />

      {Array.from({ length: 23 }).map((_, index) => {
        const cx = 92 + index * 15;
        const cy = 184 - Math.sin(index / 2) * 16;
        return <circle key={`pearl-${index}`} cx={cx} cy={cy} r="3.5" fill="#fffdf8" stroke="#d9b29d" strokeWidth="1" />;
      })}

      <path d="M100 196 C170 212 350 212 420 196" fill="none" stroke="url(#tiaraShine)" strokeWidth="9" strokeLinecap="round" />
      <path d="M156 118 C184 142 212 148 246 150" fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="5" strokeLinecap="round" />
      <path d="M276 150 C310 148 338 142 366 118" fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="5" strokeLinecap="round" />
    </motion.svg>
  );
}

export function CrownPage({ onContinue }: CrownPageProps) {
  const handleTakeClick = () => {
    setTimeout(onContinue, 350);
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#ffe7f1] px-4 py-10 flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(244,114,182,0.28),transparent_30%),radial-gradient(circle_at_82%_72%,rgba(236,72,153,0.2),transparent_30%)]" />

      {balloons.map((balloon, index) => (
        <motion.div
          key={index}
          className={`absolute hidden sm:block h-24 w-20 rounded-[50%_50%_46%_46%] bg-gradient-to-br ${balloon.color} shadow-xl`}
          style={balloon}
          animate={{ y: [0, -18, 0], rotate: [0, index % 2 === 0 ? 4 : -4, 0] }}
          transition={{ duration: 3.2 + index * 0.25, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="absolute left-4 top-4 h-8 w-4 rounded-full bg-white/45 blur-[1px]" />
          <div className="absolute -bottom-3 left-1/2 h-4 w-5 -translate-x-1/2 rotate-45 bg-inherit" />
          <div className="absolute left-1/2 top-full h-24 w-px -translate-x-1/2 bg-pink-300/70" />
        </motion.div>
      ))}

      {Array.from({ length: 24 }).map((_, index) => (
        <motion.div
          key={`confetti-${index}`}
          className={`absolute h-2 w-5 rounded-sm opacity-70 ${
            index % 4 === 0 ? 'bg-pink-400' : index % 4 === 1 ? 'bg-fuchsia-300' : index % 4 === 2 ? 'bg-rose-300' : 'bg-white'
          }`}
          style={{ left: `${5 + ((index * 13) % 90)}%`, top: `${8 + ((index * 19) % 84)}%` }}
          animate={{ y: [0, -10, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 2.5 + (index % 6) * 0.2, repeat: Infinity, delay: index * 0.04 }}
        />
      ))}

      {cheerful.map((emoji, index) => (
        <motion.div
          key={emoji}
          className="absolute hidden text-4xl drop-shadow-lg sm:block"
          style={{ left: `${9 + ((index * 17) % 80)}%`, top: `${10 + ((index * 23) % 78)}%` }}
          animate={{ y: [0, -16, 0], rotate: [0, index % 2 === 0 ? 10 : -10, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 2.8 + index * 0.16, repeat: Infinity, ease: 'easeInOut' }}
        >
          {emoji}
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 flex w-full max-w-5xl flex-col items-center text-center"
      >
        <motion.div
          initial={{ y: -42, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.12, duration: 0.7 }}
          className="mb-10"
        >
          <p className="text-pink-700 text-3xl md:text-5xl font-black italic mb-6 text-pretty">
            Finally Sonuu is here
          </p>
          <p className="text-pink-700 text-3xl md:text-5xl font-black italic leading-tight text-pretty">
            Please take this crown queen its
            <br />
            your special day
          </p>
        </motion.div>

        <div className="flex w-full flex-col items-center gap-8">
          <motion.div
            initial={{ y: 80, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.85, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <BigQueenCrown />
          </motion.div>

          <motion.button
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.65 }}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleTakeClick}
            className="mx-auto rounded-xl bg-white px-16 py-5 text-3xl font-black text-pink-600 shadow-2xl transition-all"
          >
            Next
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
