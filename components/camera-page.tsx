'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BirthdayBackdrop, RealCamera } from '@/components/birthday-decor';

interface CameraPageProps {
  onContinue: () => void;
}

export function CameraPage({ onContinue }: CameraPageProps) {
  const [photoClicked, setPhotoClicked] = useState(false);
  const [showPhoto, setShowPhoto] = useState(false);

  const handleTakePicture = () => {
    setPhotoClicked(true);
  };

  const handleShowPicture = () => {
    setShowPhoto(true);
  };

  return (
    <BirthdayBackdrop className="flex flex-col items-center justify-center px-4 py-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75 }}
        className="relative z-10 flex flex-col items-center justify-center max-w-2xl w-full"
      >
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="text-center mb-8 md:mb-10"
        >
          <p className="text-pink-700 text-xl md:text-3xl font-bold italic mb-3 text-pretty">
            Wow, that looks good on you.
          </p>
          <p className="text-purple-800 text-xl md:text-3xl font-bold italic text-pretty">
            Now get ready to take a picture.
          </p>
        </motion.div>

        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          className="mb-8 md:mb-10"
        >
          <RealCamera />
        </motion.div>

        <AnimatePresence mode="wait">
          {!photoClicked && (
            <motion.button
              key="take"
              initial={{ y: 34, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.45 }}
              whileHover={{ scale: 1.06, boxShadow: '0 20px 40px rgba(255,255,255,0.3)' }}
              whileTap={{ scale: 0.95 }}
              onClick={handleTakePicture}
              className="px-8 md:px-12 py-3 md:py-4 bg-white text-pink-600 rounded-full font-bold text-lg md:text-2xl shadow-2xl transition-all"
            >
              First click your picture
            </motion.button>
          )}

          {photoClicked && !showPhoto && (
            <motion.button
              key="show"
              initial={{ y: 34, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.45 }}
              whileHover={{ scale: 1.06, boxShadow: '0 20px 40px rgba(255,255,255,0.3)' }}
              whileTap={{ scale: 0.95 }}
              onClick={handleShowPicture}
              className="px-8 md:px-12 py-3 md:py-4 bg-white text-pink-600 rounded-full font-bold text-lg md:text-2xl shadow-2xl transition-all"
            >
              See your beautiful picture
            </motion.button>
          )}

          {showPhoto && (
            <motion.div
              key="photo"
              initial={{ opacity: 0, y: 70, scale: 0.75, rotate: -6 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
              className="flex flex-col items-center gap-6 w-full"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="relative w-full max-w-xs aspect-[4/5] rounded-3xl overflow-hidden border-8 border-white shadow-2xl bg-pink-100"
              >
                <Image src="/user-photo2.jpg" alt="Sonuu's beautiful picture" fill className="object-cover" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-pink-900/25 via-transparent to-transparent" />
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTimeout(onContinue, 300)}
                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-pink-600 rounded-full font-bold text-lg shadow-xl transition-all"
              >
                Continue
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </BirthdayBackdrop>
  );
}
