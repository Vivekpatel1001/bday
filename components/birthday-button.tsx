'use client';

import { motion } from 'framer-motion';

interface BirthdayButtonProps {
  onClick: () => void;
}

export function BirthdayButton({ onClick }: BirthdayButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className="bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 text-white px-8 py-4 rounded-full text-lg md:text-xl font-black shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      Let&apos;s go to the next birthday surprise gift
    </motion.button>
  );
}
