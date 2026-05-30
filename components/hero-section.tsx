'use client';

import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export function HeroSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleAudio = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse" />

      <div className="text-center px-4 md:px-8 z-10 max-w-4xl mx-auto">
        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 leading-tight text-balance">
          Happy Birthday
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-2xl text-muted-foreground mb-12 font-light text-balance">
          A special day for a special person
        </p>

        {/* Audio control */}
        <div className="flex justify-center mb-16">
          <button
            onClick={toggleAudio}
            className="flex items-center gap-3 px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            {isPlaying ? (
              <>
                <VolumeX size={20} />
                <span>Pause Music</span>
              </>
            ) : (
              <>
                <Volume2 size={20} />
                <span>Play Music</span>
              </>
            )}
          </button>
        </div>

        {/* Hidden audio element */}
        <audio
          id="birthdayAudio"
          className="hidden"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          loop
        >
          <source src="/birthday-music.mp3" type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>

        {/* Scroll indicator */}
        <div className="mt-20 animate-bounce">
          <svg
            className="w-6 h-6 mx-auto text-primary"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
