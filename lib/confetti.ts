'use client';

import confetti from 'canvas-confetti';

export const triggerConfetti = () => {
  try {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#EC4899', '#A855F7', '#06B6D4', '#FBBF24'],
    });
  } catch (e) {
    console.log('[v0] Confetti error:', e);
  }
};

export const triggerBigConfetti = () => {
  try {
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#FF69B4', '#FFB6D9', '#DC143C', '#FFD700'],
    });
  } catch (e) {
    console.log('[v0] Big confetti error:', e);
  }
};
