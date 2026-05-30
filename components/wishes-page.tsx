'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BirthdayBackdrop } from '@/components/birthday-decor';

interface WishesPageProps {
  onGoBack: () => void;
}

export function WishesPage({ onGoBack }: WishesPageProps) {
  const [wish, setWish] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!wish.trim()) return;

    setSubmitted(true);
    setTimeout(() => {
      setWish('');
      setSubmitted(false);
      onGoBack();
    }, 1800);
  };

  return (
    <BirthdayBackdrop className="flex items-center justify-center px-4 py-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-2xl space-y-8"
      >
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="text-center space-y-4"
        >
          <p className="text-3xl md:text-4xl font-bold text-pink-700 italic">
            Sorry, this is Sonuu.
          </p>
          <p className="text-xl md:text-2xl text-purple-800">
            Please wish her Happy Birthday Sonu.
          </p>
        </motion.div>

        {!submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="bg-white rounded-3xl p-6 md:p-10 shadow-2xl space-y-6"
          >
            <label htmlFor="birthday-wish" className="block text-lg md:text-xl font-bold text-pink-600">
              Write your birthday wish for Sonu:
            </label>

            <textarea
              id="birthday-wish"
              value={wish}
              onChange={(event) => setWish(event.target.value)}
              placeholder="Happy birthday to you..."
              className="w-full h-40 p-4 border-2 border-pink-300 rounded-xl text-gray-700 placeholder-gray-400 focus:outline-none focus:border-pink-500 resize-none"
            />

            <div className="flex flex-col sm:flex-row gap-4 justify-end">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onGoBack}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-full font-bold hover:bg-gray-300 transition-all"
              >
                Go Back
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleSubmit}
                disabled={!wish.trim()}
                className="px-8 py-3 bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white rounded-full font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send Wish
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl text-center space-y-4"
          >
            <p className="text-2xl md:text-3xl font-bold text-pink-600">Thank you for your wish.</p>
            <p className="text-lg text-gray-600">Going back to the Sonu page...</p>
          </motion.div>
        )}
      </motion.div>
    </BirthdayBackdrop>
  );
}
