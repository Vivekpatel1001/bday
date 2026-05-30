'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { triggerBigConfetti } from '@/lib/confetti';

interface PasscodePageProps {
  onSuccess: () => void;
}

const balloons = [
  { left: '7%', top: '12%', color: 'from-pink-200 via-pink-300 to-pink-500' },
  { right: '8%', top: '16%', color: 'from-rose-100 via-fuchsia-200 to-pink-400' },
  { left: '10%', bottom: '12%', color: 'from-purple-100 via-pink-200 to-pink-400' },
  { right: '12%', bottom: '10%', color: 'from-yellow-100 via-pink-200 to-rose-300' },
];

const cheerful = ['🎉', '🎊', '🥳', '🎂', '✨', '💖', '🎈', '🍰'];

export function PasscodePage({ onSuccess }: PasscodePageProps) {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState(false);
  const [photoSrc, setPhotoSrc] = useState<string>('/placeholder-user.jpg');

  const correctPasscode = '3105';

  useEffect(() => {
    if (passcode.length !== 4) return;

    if (passcode === correctPasscode) {
      triggerBigConfetti();
      setTimeout(onSuccess, 800);
      return;
    }

    setError(true);
    setPasscode('');
    setTimeout(() => setError(false), 1500);
  }, [passcode, onSuccess]);

  // Try to load a user-provided photo at /user-photo.jpeg in the public/ folder.
  // If it exists, use it; otherwise keep the placeholder.
  useEffect(() => {
    const img = new window.Image();
    img.onload = () => setPhotoSrc('/user-photo.jpeg');
    img.onerror = () => setPhotoSrc('/placeholder-user.jpg');
    img.src = '/user-photo.jpeg';
  }, []);

  const handleDigitClick = (digit: string) => {
    if (passcode.length < 4) {
      setPasscode((current) => current + digit);
      setError(false);
    }
  };

  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];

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

      {Array.from({ length: 26 }).map((_, index) => (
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

      <div className="relative z-10 grid w-full max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-[1fr_1fr] md:gap-14">
        <motion.div
          initial={{ opacity: 0, x: -60, rotate: -5 }}
          animate={{ opacity: 1, x: 0, rotate: -3 }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          className="mx-auto w-full max-w-sm"
        >
          <div className="relative bg-white p-4 pb-14 shadow-2xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-pink-100">
              <Image src={photoSrc} alt="Birthday photo" fill className="object-cover" priority />
            </div>
            <div className="absolute bottom-5 left-1/2 h-4 w-32 -translate-x-1/2 rounded-full bg-pink-100" />
          </div>
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="-mt-14 ml-[-8px] flex h-24 w-24 items-center justify-center rounded-full bg-[#d8f6bc] text-5xl shadow-xl"
          >
            🐥
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.12, duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          className="mx-auto flex w-full max-w-sm flex-col items-center"
        >
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 4, -4, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="mb-2 text-7xl"
          >
            🎂
          </motion.div>

          <h2 className="mb-4 text-center text-4xl font-black italic text-pink-700 md:text-5xl">Enter Passcode</h2>

          <div className={`mb-6 flex justify-center gap-3 transition-all duration-300 ${error ? 'animate-shake' : ''}`}>
            {[0, 1, 2, 3].map((index) => (
              <motion.div
                key={index}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.22 + index * 0.08 }}
                className={`h-14 w-14 rounded-xl border-[5px] border-white shadow-lg flex items-center justify-center text-2xl font-black ${
                  passcode[index] ? 'bg-white text-pink-600' : 'bg-pink-300/60 text-white'
                }`}
              >
                {passcode[index] ? '*' : ''}
              </motion.div>
            ))}
          </div>

          {error && <p className="mb-3 text-center text-sm font-black text-pink-700">Wrong passcode. Try again.</p>}

          <div className="grid w-full max-w-xs grid-cols-3 gap-3">
            {digits.map((digit) => (
              <motion.button
                key={digit}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => handleDigitClick(digit)}
                className="aspect-square rounded-full bg-white text-4xl font-black text-pink-700 shadow-xl transition-all hover:bg-pink-50"
              >
                {digit}
              </motion.button>
            ))}
          </div>

          <p className="mt-6 text-center text-2xl font-black italic text-pink-700">hint- your favourite number</p>

          {passcode.length > 0 && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setPasscode((current) => current.slice(0, -1))}
              className="mt-4 rounded-full bg-white/90 px-7 py-2 text-sm font-black text-pink-600 shadow-lg"
            >
              Delete
            </motion.button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
