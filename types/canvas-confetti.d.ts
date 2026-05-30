declare module 'canvas-confetti' {
  interface ConfettiOptions {
    particleCount?: number;
    spread?: number;
    startVelocity?: number;
    ticks?: number;
    gravity?: number;
    scalar?: number;
    origin?: {
      x?: number;
      y?: number;
    };
    colors?: string[];
  }

  export default function confetti(options?: ConfettiOptions): void;
}
