'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BirthdayBackdrop, RealGiftBox } from '@/components/birthday-decor';

const gifts = [
  { id: 1, name: 'Cookie and Cream Sandwich Ice Cream', tone: 'from-pink-200 to-purple-200' },
  { id: 2, name: 'Aamchi Mango Ice Cream', tone: 'from-yellow-200 to-pink-200' },
  { id: 3, name: 'American Nuts Ice Cream', tone: 'from-amber-200 to-purple-200' },
  { id: 4, name: 'Kunafa Chocolate', tone: 'from-orange-200 to-pink-200' },
  { id: 5, name: 'Dairy Milk Bubbly Silk', tone: 'from-violet-200 to-pink-200' },
];

interface GiftBoxProps {
  onComplete: () => void;
}

function GiftPrize({ tone }: { tone: string }) {
  return (
    <div className={`relative mx-auto mb-6 h-32 w-40 rounded-3xl bg-gradient-to-br ${tone} shadow-xl border-4 border-white`}>
      <div className="absolute left-1/2 top-0 h-full w-5 -translate-x-1/2 bg-white/80" />
      <div className="absolute left-0 top-1/2 h-5 w-full -translate-y-1/2 bg-white/80" />
      <div className="absolute left-1/2 top-3 h-12 w-12 -translate-x-1/2 rotate-45 rounded-xl bg-pink-400 shadow-md" />
    </div>
  );
}

export function GiftBox({ onComplete }: GiftBoxProps) {
  const [stage, setStage] = useState<'closed' | 'ready' | 'box' | 'gift' | 'done'>('closed');
  const [currentGiftIndex, setCurrentGiftIndex] = useState(0);
  const [opening, setOpening] = useState(false);

  const openBox = () => {
    setOpening(true);
    setTimeout(() => {
      setOpening(false);
      setStage(currentGiftIndex === 0 ? 'ready' : 'gift');
    }, 900);
  };

  const startGifts = () => {
    setStage('gift');
  };

  const chooseGift = () => {
    if (currentGiftIndex + 1 === gifts.length) {
      setTimeout(() => setStage('done'), 700);
      return;
    }

    setCurrentGiftIndex((index) => index + 1);
    setStage('box');
  };

  const currentGift = gifts[currentGiftIndex];

  return (
    <BirthdayBackdrop className="py-24 px-4 flex flex-col items-center justify-center">
      <AnimatePresence mode="wait">
        {stage === 'closed' && (
          <motion.div
            key="closed"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.45 }}
            onClick={openBox}
            className="cursor-pointer flex flex-col items-center"
          >
            <RealGiftBox opening={opening} />
            <p className="text-center mt-8 text-2xl text-pink-700 font-black italic">Click the gift box</p>
          </motion.div>
        )}

        {stage === 'ready' && (
          <motion.div
            key="ready"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.86 }}
            className="text-center space-y-8 max-w-3xl"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-purple-800">
              Are you ready for your special gifts?
            </h2>
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={startGifts}
              className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-10 md:px-12 py-4 rounded-full text-xl md:text-2xl font-bold shadow-xl hover:shadow-2xl transition-all"
            >
              Yes, I am fully ready
            </motion.button>
          </motion.div>
        )}

        {stage === 'box' && (
          <motion.div
            key="box"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={openBox}
            className="cursor-pointer flex flex-col items-center"
          >
            <RealGiftBox opening={opening} />
            <p className="text-center mt-8 text-2xl text-pink-700 font-black italic">
              Open gift {currentGiftIndex + 1} of {gifts.length}
            </p>
          </motion.div>
        )}

        {stage === 'gift' && (
          <motion.div
            key={currentGift.id}
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.9 }}
            className="w-full max-w-lg text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-purple-800 mb-8">Choose Your Gift</h2>
            <motion.button
              whileHover={{ scale: 1.04, y: -6 }}
              whileTap={{ scale: 0.96 }}
              onClick={chooseGift}
              className={`w-full rounded-3xl p-8 md:p-10 bg-gradient-to-br ${currentGift.tone} text-gray-800 shadow-2xl border-4 border-white transition-all`}
            >
              <GiftPrize tone={currentGift.tone} />
              <span className="block text-2xl md:text-3xl font-bold">{currentGift.name}</span>
              <span className="block mt-4 text-sm md:text-base text-gray-600">
                Tap this gift to receive it.
              </span>
            </motion.button>
          </motion.div>
        )}

        {stage === 'done' && (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-8 w-full max-w-3xl"
          >
            <div className="mx-auto h-2 w-28 rounded-full bg-gradient-to-r from-pink-400 via-purple-400 to-yellow-300" />
            <h2 className="text-5xl md:text-6xl font-bold text-purple-800">All gifts selected!</h2>
            <p className="text-2xl md:text-3xl text-pink-700 font-bold">You chose amazing gifts.</p>
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={onComplete}
              className="bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-800 px-10 md:px-12 py-4 rounded-full text-xl font-bold shadow-xl hover:shadow-2xl transition-all mt-6"
            >
              Continue to Next Surprise
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </BirthdayBackdrop>
  );
}
