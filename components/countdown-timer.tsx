'use client';

import { useState, useEffect } from 'react';

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const calculateTimeLeft = () => {
      // Target: June 1st, 2026 at 12:00 AM
      const targetDate = new Date('2026-06-01T00:00:00').getTime();
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (difference / (1000 * 60 * 60)) % 24
          ),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!mounted) {
    return (
      <div className="flex justify-center items-center gap-2 md:gap-4 py-2">
        <div className="text-center">
          <div className="text-2xl md:text-3xl font-bold text-primary">0</div>
          <div className="text-xs md:text-sm text-muted-foreground">Days</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center gap-2 md:gap-4 py-3 px-4 bg-gradient-to-r from-accent/5 to-primary/5 rounded-lg border border-accent/20">
      <div className="text-center">
        <div className="text-2xl md:text-4xl font-bold text-primary">
          {String(timeLeft.days).padStart(2, '0')}
        </div>
        <div className="text-xs md:text-sm text-muted-foreground">Days</div>
      </div>
      <div className="text-primary/40 text-2xl">:</div>
      <div className="text-center">
        <div className="text-2xl md:text-4xl font-bold text-primary">
          {String(timeLeft.hours).padStart(2, '0')}
        </div>
        <div className="text-xs md:text-sm text-muted-foreground">Hours</div>
      </div>
      <div className="text-primary/40 text-2xl">:</div>
      <div className="text-center">
        <div className="text-2xl md:text-4xl font-bold text-primary">
          {String(timeLeft.minutes).padStart(2, '0')}
        </div>
        <div className="text-xs md:text-sm text-muted-foreground">Minutes</div>
      </div>
      <div className="text-primary/40 text-2xl">:</div>
      <div className="text-center">
        <div className="text-2xl md:text-4xl font-bold text-primary">
          {String(timeLeft.seconds).padStart(2, '0')}
        </div>
        <div className="text-xs md:text-sm text-muted-foreground">Seconds</div>
      </div>
    </div>
  );
}
