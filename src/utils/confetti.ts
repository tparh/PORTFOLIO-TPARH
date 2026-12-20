import confetti from 'canvas-confetti';

const PARTY_COLORS = ['#3b82f6', '#60a5fa', '#818cf8', '#f59e0b', '#fb7185', '#2dd4bf', '#a78bfa'];
const WARM_COLORS = ['#9a5b13', '#d4a36a', '#f5e6c8', '#78441a', '#e0b16a'];
const GOLD_COLORS = ['#fbbf24', '#f59e0b', '#fef3c7', '#e5e1d8', '#d97706'];
const MATRIX_COLORS = ['#39ff88', '#22c55e', '#86efac', '#15803d'];
const MICRO_COLORS = ['#272522', '#9a5b13', '#d4a36a', '#e5e1d8'];

// Subtle tactile micro-pop for quick interactive clicks (badge, title, logo, glyph)
export function launchMicroPop(origin = { x: 0.5, y: 0.5 }) {
  confetti({
    particleCount: 16,
    spread: 52,
    startVelocity: 24,
    gravity: 1.05,
    decay: 0.91,
    ticks: 110,
    scalar: 0.8,
    origin,
    colors: MICRO_COLORS,
    zIndex: 130,
    disableForReducedMotion: true,
  });
}

// Crisp warm amber/gold sparkles for email copy & Midnight Brew
export function launchCoffeeSparkles(origin = { x: 0.5, y: 0.8 }) {
  confetti({
    particleCount: 28,
    spread: 60,
    startVelocity: 26,
    gravity: 0.55,
    decay: 0.93,
    ticks: 160,
    scalar: 0.9,
    origin,
    colors: WARM_COLORS,
    zIndex: 130,
    disableForReducedMotion: true,
  });
}

// Clean copy/send celebration matching the warm editorial palette
export function popConfetti(origin = { x: 0.5, y: 0.55 }, count = 38) {
  confetti({
    particleCount: count,
    spread: 70,
    startVelocity: 33,
    gravity: 0.95,
    decay: 0.92,
    ticks: 155,
    scalar: 0.9,
    origin,
    colors: WARM_COLORS.concat(['#272522', '#e5e1d8']),
    zIndex: 130,
    disableForReducedMotion: true,
  });
}

// Top-down VIP gold shower for `sudo hire`
export function launchGoldShower() {
  [0.2, 0.5, 0.8].forEach((x, i) => {
    window.setTimeout(() => {
      confetti({
        particleCount: 28,
        angle: 270,
        spread: 68,
        startVelocity: 22,
        gravity: 0.72,
        decay: 0.93,
        ticks: 185,
        scalar: 0.95,
        origin: { x, y: 0.04 },
        colors: GOLD_COLORS,
        zIndex: 130,
        disableForReducedMotion: true,
      });
    }, i * 140);
  });
}

// Minimal phosphor digital burst for Matrix mode
export function launchMatrixPulse() {
  confetti({
    particleCount: 30,
    spread: 95,
    startVelocity: 28,
    gravity: 0.82,
    decay: 0.92,
    ticks: 145,
    scalar: 0.75,
    shapes: ['square'],
    origin: { x: 0.5, y: 0.45 },
    colors: MATRIX_COLORS,
    zIndex: 130,
    disableForReducedMotion: true,
  });
}

// Crisp radial burst for console egg
export function launchTechBurst() {
  confetti({
    particleCount: 32,
    spread: 120,
    startVelocity: 30,
    gravity: 0.9,
    decay: 0.92,
    ticks: 150,
    scalar: 0.85,
    origin: { x: 0.5, y: 0.5 },
    colors: ['#9a5b13', '#e0b16a', '#64748b', '#e2e8f0'],
    zIndex: 130,
    disableForReducedMotion: true,
  });
}

// Classic twin sweeping side cannons reserved for `party` / Konami code
export function launchPartyCannons() {
  const shoot = (delay: number, count: number, vel: number) => {
    window.setTimeout(() => {
      confetti({
        particleCount: count,
        angle: 60,
        spread: 58,
        startVelocity: vel,
        decay: 0.92,
        ticks: 190,
        origin: { x: 0.03, y: 0.76 },
        colors: PARTY_COLORS,
        zIndex: 130,
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: count,
        angle: 120,
        spread: 58,
        startVelocity: vel,
        decay: 0.92,
        ticks: 190,
        origin: { x: 0.97, y: 0.76 },
        colors: PARTY_COLORS,
        zIndex: 130,
        disableForReducedMotion: true,
      });
    }, delay);
  };

  shoot(0, 44, 48);
  shoot(220, 34, 42);
  shoot(460, 26, 38);
}

// Grand multi-wave celebration for unlocking all 12/12 secrets
export function launchFinaleCelebration() {
  launchPartyCannons();
  [
    { delay: 280, x: 0.3, y: 0.42 },
    { delay: 560, x: 0.7, y: 0.38 },
    { delay: 880, x: 0.5, y: 0.32 },
  ].forEach(({ delay, x, y }) => {
    window.setTimeout(() => {
      confetti({
        particleCount: 46,
        spread: 130,
        startVelocity: 34,
        gravity: 0.85,
        decay: 0.92,
        ticks: 195,
        origin: { x, y },
        colors: GOLD_COLORS.concat(PARTY_COLORS.slice(0, 3)),
        zIndex: 140,
        disableForReducedMotion: true,
      });
    }, delay);
  });
}

// Backwards-compatible alias for any gentle unlock sparks
export const launchUnlockSpark = launchMicroPop;
