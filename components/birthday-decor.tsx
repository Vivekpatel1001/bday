'use client';

import { motion } from 'framer-motion';

const balloonStyles = [
  'left-[7%] top-[18%] bg-gradient-to-br from-pink-200 via-pink-400 to-pink-600',
  'right-[8%] top-[22%] bg-gradient-to-br from-purple-200 via-purple-400 to-purple-600',
  'left-[12%] bottom-[14%] bg-gradient-to-br from-yellow-100 via-amber-300 to-orange-400',
  'right-[13%] bottom-[13%] bg-gradient-to-br from-rose-100 via-rose-300 to-pink-500',
];

const confettiPieces = [
  { left: '12%', top: '34%', color: 'bg-pink-400', delay: 0 },
  { left: '24%', top: '18%', color: 'bg-yellow-300', delay: 0.25 },
  { left: '43%', top: '25%', color: 'bg-purple-400', delay: 0.5 },
  { left: '67%', top: '16%', color: 'bg-fuchsia-400', delay: 0.75 },
  { left: '78%', top: '44%', color: 'bg-rose-300', delay: 0.35 },
  { left: '51%', top: '78%', color: 'bg-amber-300', delay: 0.6 },
];

export function BirthdayBackdrop({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative min-h-screen overflow-hidden bg-[#fff7fb] ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(244,114,182,0.22),transparent_30%),radial-gradient(circle_at_82%_62%,rgba(168,85,247,0.18),transparent_32%),linear-gradient(135deg,rgba(255,255,255,0.95),rgba(255,228,240,0.55))]" />

      <div className="absolute left-0 right-0 top-0 h-24 pointer-events-none overflow-hidden">
        <div className="absolute left-0 top-0 h-2 w-full bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400" />
        <div className="absolute left-1/2 top-0 h-32 w-[120vw] -translate-x-1/2 rounded-b-[50%] border-b-4 border-pink-300/70" />
        {Array.from({ length: 16 }).map((_, index) => (
          <motion.div
            key={index}
            className={`absolute top-3 h-12 w-10 origin-top [clip-path:polygon(0_0,100%_0,50%_100%)] ${
              index % 3 === 0 ? 'bg-pink-300' : index % 3 === 1 ? 'bg-purple-300' : 'bg-yellow-200'
            }`}
            style={{ left: `${index * 7 - 4}%` }}
            animate={{ rotate: [0, index % 2 === 0 ? 4 : -4, 0] }}
            transition={{ duration: 2.8 + index * 0.05, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {balloonStyles.map((style, index) => (
        <motion.div
          key={style}
          className={`absolute hidden sm:block h-24 w-20 rounded-[50%_50%_46%_46%] shadow-xl ${style}`}
          animate={{ y: [0, -18, 0], rotate: [0, index % 2 === 0 ? 4 : -4, 0] }}
          transition={{ duration: 3.5 + index * 0.35, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="absolute left-4 top-4 h-8 w-4 rounded-full bg-white/35 blur-[1px]" />
          <div className="absolute -bottom-3 left-1/2 h-4 w-5 -translate-x-1/2 rotate-45 bg-inherit" />
          <div className="absolute left-1/2 top-full h-24 w-px -translate-x-1/2 bg-pink-200/80" />
        </motion.div>
      ))}

      {confettiPieces.map((piece) => (
        <motion.div
          key={`${piece.left}-${piece.top}`}
          className={`absolute h-2 w-5 rounded-sm ${piece.color} opacity-60`}
          style={{ left: piece.left, top: piece.top }}
          animate={{ y: [0, -12, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 3, repeat: Infinity, delay: piece.delay, ease: 'easeInOut' }}
        />
      ))}

      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function RealGiftBox({ opening = false, className = '' }: { opening?: boolean; className?: string }) {
  return (
    <motion.div
      animate={opening ? { scale: [1, 1.08, 0.98, 1], rotate: [0, -3, 3, 0] } : { y: [0, -14, 0] }}
      transition={opening ? { duration: 0.8 } : { repeat: Infinity, duration: 2.4 }}
      className={`relative h-72 w-80 ${className}`}
    >
      <div className="absolute bottom-5 left-8 h-[184px] w-64 rounded-b-2xl bg-gradient-to-br from-[#f7b7bf] via-[#eaa0a9] to-[#d98591] shadow-[0_26px_48px_rgba(190,24,93,0.28)]" />
      <div className="absolute bottom-[184px] left-5 h-16 w-[280px] rounded-lg bg-gradient-to-br from-[#ffc4cc] via-[#efadb6] to-[#db8c99] shadow-xl" />
      <div className="absolute bottom-5 left-1/2 h-64 w-10 -translate-x-1/2 bg-gradient-to-r from-white via-rose-50 to-white shadow-inner" />
      <div className="absolute bottom-[186px] left-1/2 h-16 w-12 -translate-x-1/2 bg-gradient-to-r from-white via-rose-50 to-white" />
      <div className="absolute bottom-[194px] left-[68px] h-14 w-[152px] rounded-full border-[12px] border-white/95 border-r-transparent rotate-[-8deg]" />
      <div className="absolute bottom-[194px] right-[68px] h-14 w-[152px] rounded-full border-[12px] border-white/95 border-l-transparent rotate-[8deg]" />
      <div className="absolute bottom-[205px] left-1/2 h-20 w-20 -translate-x-1/2 rotate-45 rounded-2xl bg-white/90 shadow-lg" />
      <div className="absolute bottom-7 left-10 h-36 w-14 bg-white/10 blur-xl" />
      <div className="absolute bottom-3 left-12 h-8 w-56 rounded-[50%] bg-pink-950/15 blur-lg" />
    </motion.div>
  );
}

export function RealCake({ className = '' }: { className?: string }) {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      className={`relative h-48 w-56 ${className}`}
    >
      <div className="absolute bottom-0 left-3 h-10 w-[200px] rounded-[50%] bg-pink-900/20 blur-sm" />
      <div className="absolute bottom-8 left-5 h-24 w-[184px] rounded-b-3xl rounded-t-xl bg-gradient-to-b from-rose-200 to-pink-400 shadow-2xl" />
      <div className="absolute bottom-28 left-9 h-16 w-[152px] rounded-b-2xl rounded-t-xl bg-gradient-to-b from-amber-50 to-pink-200 shadow-lg" />
      <div className="absolute bottom-40 left-[82px] h-7 w-3 rounded-sm bg-pink-500" />
      <div className="absolute bottom-[184px] left-[78px] h-5 w-5 rounded-full bg-gradient-to-br from-yellow-100 to-orange-400 shadow-lg" />
      <div className="absolute bottom-40 left-[112px] h-7 w-3 rounded-sm bg-purple-500" />
      <div className="absolute bottom-[184px] left-[108px] h-5 w-5 rounded-full bg-gradient-to-br from-yellow-100 to-orange-400 shadow-lg" />
      <div className="absolute bottom-[100px] left-8 h-4 w-40 rounded-full bg-white/75" />
      <div className="absolute bottom-[60px] left-10 h-3 w-36 rounded-full bg-purple-300/80" />
    </motion.div>
  );
}

export function RealCrown() {
  return (
    <motion.div
      animate={{ y: [0, -10, 0], rotate: [0, 2, -2, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      className="relative h-40 w-56"
    >
      <div className="absolute bottom-5 left-5 h-20 w-[184px] rounded-b-2xl bg-gradient-to-br from-yellow-200 via-amber-400 to-yellow-600 shadow-2xl" />
      <div className="absolute bottom-20 left-5 h-24 w-16 -skew-x-12 bg-gradient-to-br from-yellow-200 via-amber-400 to-yellow-600" />
      <div className="absolute bottom-20 left-20 h-28 w-16 bg-gradient-to-br from-yellow-200 via-amber-400 to-yellow-600 [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
      <div className="absolute bottom-20 right-5 h-24 w-16 skew-x-12 bg-gradient-to-br from-yellow-200 via-amber-400 to-yellow-600" />
      <div className="absolute bottom-9 left-9 h-5 w-5 rounded-full bg-pink-500 shadow-inner" />
      <div className="absolute bottom-9 left-[102px] h-5 w-5 rounded-full bg-purple-500 shadow-inner" />
      <div className="absolute bottom-9 right-9 h-5 w-5 rounded-full bg-rose-500 shadow-inner" />
    </motion.div>
  );
}

export function RealCamera() {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      className="relative h-40 w-52"
    >
      <div className="absolute bottom-4 left-4 h-28 w-44 rounded-3xl bg-gradient-to-br from-zinc-100 to-zinc-300 shadow-2xl border border-white" />
      <div className="absolute bottom-16 left-16 h-20 w-20 rounded-full bg-zinc-800 shadow-inner border-[10px] border-zinc-600" />
      <div className="absolute bottom-[84px] left-[84px] h-8 w-8 rounded-full bg-gradient-to-br from-sky-200 to-sky-600" />
      <div className="absolute bottom-28 left-11 h-7 w-16 rounded-t-xl bg-zinc-200 shadow-md" />
      <div className="absolute bottom-[108px] right-10 h-5 w-8 rounded-full bg-pink-400 shadow" />
    </motion.div>
  );
}

export function RealLetter() {
  return (
    <div className="relative h-56 w-80 max-w-[88vw] rounded-2xl bg-gradient-to-br from-rose-50 to-pink-100 shadow-2xl border border-white overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-32 bg-white/70 [clip-path:polygon(0_0,50%_72%,100%_0,100%_100%,0_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-br from-pink-100 to-purple-100 [clip-path:polygon(0_0,50%_68%,100%_0,100%_100%,0_100%)]" />
      <div className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-xl bg-pink-400 shadow-lg" />
    </div>
  );
}
