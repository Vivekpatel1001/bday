'use client';

import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

export function ConfettiOnMove() {
  const lastRun = useRef(0);

  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      const now = Date.now();
      if (now - lastRun.current < 90) return;
      lastRun.current = now;

      confetti({
        particleCount: 5,
        spread: 28,
        startVelocity: 14,
        ticks: 45,
        gravity: 0.9,
        scalar: 0.65,
        origin: {
          x: event.clientX / window.innerWidth,
          y: event.clientY / window.innerHeight,
        },
        colors: ['#f9a8d4', '#f472b6', '#fbcfe8', '#ffffff', '#fde68a'],
      });
    };

    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return null;
}
