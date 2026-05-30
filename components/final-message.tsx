'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BirthdayBackdrop } from '@/components/birthday-decor';

interface FinalMessageProps {
  personalMessage: string;
}

type FinalStage = 'mail' | 'letter' | 'last' | 'reminder';

function OpeningMail({ opened }: { opened: boolean }) {
  return (
    <div className="relative h-72 w-[28rem] max-w-[90vw]">
      <motion.div
        initial={false}
        animate={opened ? { y: -104, opacity: 1, scale: 1 } : { y: 30, opacity: 0.7, scale: 0.96 }}
        transition={{ duration: 0.75, ease: [0.34, 1.56, 0.64, 1] }}
        className="absolute left-1/2 top-10 h-48 w-72 -translate-x-1/2 rounded-xl bg-white shadow-2xl"
      >
        <div className="p-7 text-center">
          <p className="text-2xl font-black italic text-pink-700">For Sonuu</p>
          <div className="mx-auto mt-4 h-2 w-24 rounded-full bg-gradient-to-r from-pink-300 via-fuchsia-300 to-yellow-200" />
        </div>
      </motion.div>
      <div className="absolute bottom-0 left-1/2 h-48 w-[26rem] max-w-[88vw] -translate-x-1/2 overflow-hidden rounded-3xl bg-gradient-to-br from-pink-200 to-rose-300 shadow-2xl">
        <motion.div
          initial={false}
          animate={opened ? { rotateX: 180, y: -20 } : { rotateX: 0, y: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-x-0 top-0 h-28 origin-top bg-gradient-to-br from-pink-100 to-rose-200 [clip-path:polygon(0_0,50%_100%,100%_0)]"
        />
        <div className="absolute inset-x-0 bottom-0 h-[136px] bg-gradient-to-br from-pink-300 to-rose-300 [clip-path:polygon(0_0,50%_58%,100%_0,100%_100%,0_100%)]" />
        <div className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-xl bg-white/80 shadow-lg" />
      </div>
    </div>
  );
}

export function FinalMessage({ personalMessage }: FinalMessageProps) {
  const [stage, setStage] = useState<FinalStage>('mail');
  const [opened, setOpened] = useState(false);

  const goNext = (nextStage: FinalStage) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStage(nextStage);
  };

  const openMail = () => {
    setOpened(true);
    setTimeout(() => goNext('letter'), 950);
  };

  return (
    <BirthdayBackdrop className="py-24 px-4 flex flex-col items-center justify-center">
      <AnimatePresence mode="wait">
        {stage === 'mail' && (
          <motion.div
            key="mail"
            initial={{ opacity: 0, y: 40, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.92 }}
            className="text-center"
          >
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={openMail}
              className="group relative mx-auto flex flex-col items-center justify-center"
            >
              <OpeningMail opened={opened} />
              <span className="relative mt-8 text-2xl font-black italic text-pink-700">Click the mail</span>
            </motion.button>
          </motion.div>
        )}

        {stage === 'letter' && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 80, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -35 }}
            transition={{ duration: 0.75, ease: [0.34, 1.56, 0.64, 1] }}
            className="w-full max-w-4xl text-center"
          >
            <div className="relative mx-auto rounded-[2rem] bg-white p-8 md:p-14 shadow-[0_28px_70px_rgba(190,24,93,0.22)]">
              <div className="absolute left-8 right-8 top-8 h-px bg-pink-100" />
              <h2 className="mb-7 text-4xl md:text-5xl font-black italic text-pink-700">My birthday letter for you</h2>
              <p className="text-2xl md:text-3xl font-bold text-gray-800 leading-relaxed whitespace-pre-wrap text-left">{personalMessage}</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => goNext('last')}
              className="mt-8 bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white px-10 py-4 rounded-full text-xl font-black shadow-xl"
            >
              Continue to my last wish
            </motion.button>
          </motion.div>
        )}

        {stage === 'last' && (
          <motion.div
            key="last"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="relative w-full max-w-4xl text-center"
          >
            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-7xl font-black italic text-pink-700 mb-7"
            >
              Once again happiest birthday to you Sonuu
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.75 }}
              className="rounded-[2rem] bg-white/85 border border-pink-100 shadow-2xl p-8 md:p-10"
            >
              <p className="text-2xl md:text-3xl font-black italic text-pink-700">One more message for you</p>
              <p className="mt-5 text-xl md:text-2xl font-semibold text-gray-800">
                Keep smiling, keep glowing, and always remember how special you are.
              </p>
              <p className="mt-6 text-xl md:text-2xl font-semibold text-gray-800">
                Good night, have a peaceful and beautiful night.
              </p>
            </motion.div>
            <motion.button
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.65 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => goNext('reminder')}
              className="mt-8 bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white px-10 py-4 rounded-full text-xl font-black shadow-xl"
            >
              One last reminder
            </motion.button>
          </motion.div>
        )}

        {stage === 'reminder' && (
          <motion.div
            key="reminder"
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-4xl text-center"
          >
            <div className="rounded-[2rem] bg-white/85 border border-pink-100 shadow-2xl p-8 md:p-12">
              <div className="mb-6 text-6xl">🥳💖🎂</div>
              <h2 className="text-4xl md:text-6xl font-black italic text-pink-700">Please be ready</h2>
              <p className="mt-6 text-2xl md:text-3xl font-bold leading-relaxed text-gray-800">
                Please be ready for your tomorrow&apos;s surprise gift for you, always stay happy 😊
                <br />
                Once again wishing happy birthday to you Sonuu.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </BirthdayBackdrop>
  );
}
