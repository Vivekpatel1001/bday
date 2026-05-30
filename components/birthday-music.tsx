'use client';

import { useEffect } from 'react';

const BIRTHDAY_SONG_SRC = '/bday%20song.mp3';

export function BirthdayMusic({ playing }: { playing: boolean }) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    if (!playing) return;

    const audio = new Audio(BIRTHDAY_SONG_SRC);
    audio.loop = true;
    audio.volume = 0.72;

    audio.play().catch(() => {
      // Browsers can block autoplay if the previous click is not considered a user gesture.
    });

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [playing]);

  return null;
}
