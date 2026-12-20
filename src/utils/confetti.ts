import confetti from 'canvas-confetti';

const PALETTE = ['#059669', '#10b981', '#34d399', '#6ee7b7', '#f59e0b', '#fbbf24', '#38bdf8', '#fb7185'];

export function popConfetti(origin = { x: 0.5, y: 0.55 }, count = 58) {
  // Primary punchy burst with mixed shapes
  confetti({
    particleCount: count,
    spread: 78,
    startVelocity: 38,
    gravity: 0.92,
    ticks: 210,
    scalar: 1.05,
    shapes: ['circle', 'square'],
    origin,
    colors: PALETTE,
    zIndex: 130,
    disableForReducedMotion: true,
  });

  // Secondary star shimmer burst
  confetti({
    particleCount: Math.max(12, Math.floor(count * 0.35)),
    spread: 110,
    startVelocity: 26,
    gravity: 0.72,
    ticks: 230,
    scalar: 0.85,
    shapes: ['star'],
    origin,
    colors: ['#34d399', '#fbbf24', '#f8fafc', '#10b981'],
    zIndex: 130,
    disableForReducedMotion: true,
  });
}

export function launchUnlockSpark(origin = { x: 0.5, y: 0.75 }) {
  confetti({
    particleCount: 28,
    spread: 60,
    startVelocity: 32,
    gravity: 0.95,
    ticks: 165,
    shapes: ['star', 'circle'],
    origin,
    colors: ['#10b981', '#34d399', '#fbbf24'],
    zIndex: 130,
    disableForReducedMotion: true,
  });
}

export function launchPartyCannons() {
  // Immediate twin center-angled fan pop
  confetti({
    particleCount: 65,
    angle: 62,
    spread: 62,
    startVelocity: 52,
    origin: { x: 0.02, y: 0.78 },
    colors: PALETTE,
    shapes: ['circle', 'square', 'star'],
    ticks: 240,
    zIndex: 130,
    disableForReducedMotion: true,
  });
  confetti({
    particleCount: 65,
    angle: 118,
    spread: 62,
    startVelocity: 52,
    origin: { x: 0.98, y: 0.78 },
    colors: PALETTE,
    shapes: ['circle', 'square', 'star'],
    ticks: 240,
    zIndex: 130,
    disableForReducedMotion: true,
  });

  // Sustained celebratory ribbon stream
  const end = Date.now() + 1450;
  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 60 + Math.random() * 14,
      spread: 55,
      startVelocity: 40 + Math.random() * 15,
      origin: { x: 0.02, y: 0.72 },
      colors: PALETTE,
      ticks: 210,
      zIndex: 130,
      disableForReducedMotion: true,
    });
    confetti({
      particleCount: 5,
      angle: 106 + Math.random() * 14,
      spread: 55,
      startVelocity: 40 + Math.random() * 15,
      origin: { x: 0.98, y: 0.72 },
      colors: PALETTE,
      ticks: 210,
      zIndex: 130,
      disableForReducedMotion: true,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}

export function launchFinaleCelebration() {
  launchPartyCannons();
  const bursts = [
    { delay: 250, x: 0.25, y: 0.42 },
    { delay: 500, x: 0.75, y: 0.38 },
    { delay: 820, x: 0.5, y: 0.32 },
    { delay: 1180, x: 0.32, y: 0.48 },
    { delay: 1420, x: 0.68, y: 0.44 },
  ];

  bursts.forEach(({ delay, x, y }) => {
    window.setTimeout(() => {
      confetti({
        particleCount: 55,
        spread: 360,
        startVelocity: 30,
        gravity: 0.85,
        ticks: 220,
        shapes: ['star', 'circle'],
        origin: { x, y },
        colors: PALETTE,
        zIndex: 140,
        disableForReducedMotion: true,
      });
    }, delay);
  });
}
