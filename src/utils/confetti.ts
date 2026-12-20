import confetti from 'canvas-confetti';

const PALETTE = ['#3b82f6', '#60a5fa', '#818cf8', '#f59e0b', '#fb7185', '#2dd4bf', '#a78bfa'];

// Lightweight, 60fps confetti bursts — avoids spamming heavy rAF loops while modals animate
export function popConfetti(origin = { x: 0.5, y: 0.55 }, count = 48) {
  confetti({
    particleCount: count,
    spread: 74,
    startVelocity: 36,
    gravity: 0.95,
    decay: 0.92,
    ticks: 165,
    scalar: 0.95,
    origin,
    colors: PALETTE,
    zIndex: 130,
    disableForReducedMotion: true,
  });
}

export function launchUnlockSpark(origin = { x: 0.5, y: 0.78 }) {
  confetti({
    particleCount: 24,
    spread: 56,
    startVelocity: 30,
    gravity: 1,
    decay: 0.91,
    ticks: 130,
    scalar: 0.85,
    origin,
    colors: ['#60a5fa', '#818cf8', '#fbbf24', '#2dd4bf'],
    zIndex: 130,
    disableForReducedMotion: true,
  });
}

export function launchPartyCannons() {
  // Smooth staggered side cannons (no heavy rAF spam)
  const shoot = (delay: number, count: number, vel: number) => {
    window.setTimeout(() => {
      confetti({
        particleCount: count,
        angle: 60,
        spread: 56,
        startVelocity: vel,
        decay: 0.92,
        ticks: 185,
        origin: { x: 0.03, y: 0.76 },
        colors: PALETTE,
        zIndex: 130,
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: count,
        angle: 120,
        spread: 56,
        startVelocity: vel,
        decay: 0.92,
        ticks: 185,
        origin: { x: 0.97, y: 0.76 },
        colors: PALETTE,
        zIndex: 130,
        disableForReducedMotion: true,
      });
    }, delay);
  };

  shoot(0, 42, 48);
  shoot(220, 32, 42);
  shoot(460, 26, 38);
}

export function launchFinaleCelebration() {
  launchPartyCannons();
  const waves = [
    { delay: 280, x: 0.3, y: 0.42 },
    { delay: 560, x: 0.7, y: 0.38 },
    { delay: 880, x: 0.5, y: 0.34 },
  ];
  waves.forEach(({ delay, x, y }) => {
    window.setTimeout(() => {
      confetti({
        particleCount: 44,
        spread: 120,
        startVelocity: 32,
        gravity: 0.88,
        decay: 0.92,
        ticks: 185,
        origin: { x, y },
        colors: PALETTE,
        zIndex: 140,
        disableForReducedMotion: true,
      });
    }, delay);
  });
}
