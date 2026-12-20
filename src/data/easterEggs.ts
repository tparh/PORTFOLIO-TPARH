export type EggId =
  | 'ping-dot'
  | 'theme-flip'
  | 'title-click'
  | 'peek-bot'
  | 'blueprint-pulse'
  | 'wave-signal'
  | 'mini-terminal'
  | 'matrix-mode'
  | 'party-code'
  | 'console-egg';

export interface EasterEggMeta {
  id: EggId;
  title: string;
  difficulty: 'Easy' | 'Playful' | 'Hidden';
  hint: string;
  cheat: string;
  actionLabel: string;
}

export const EASTER_EGGS: EasterEggMeta[] = [
  {
    id: 'ping-dot',
    title: 'Live Status Boop',
    difficulty: 'Easy',
    hint: 'A tiny pulsing green dot sits on Parth’s portrait. Give it a quick poke.',
    cheat: 'On the Home page, click the green pulsing status dot at the corner of the photo.',
    actionLabel: 'Boop dot',
  },
  {
    id: 'theme-flip',
    title: 'Monogram Morph',
    difficulty: 'Easy',
    hint: 'Flip between Light and Dark mode and watch the PT monogram transform.',
    cheat: 'Click the sun/moon icon in the top navigation bar.',
    actionLabel: 'Flip theme',
  },
  {
    id: 'title-click',
    title: 'Secret Alias Cycle',
    difficulty: 'Easy',
    hint: 'Try tapping the big "Parth Thakre" name on the Home page 3 times quickly.',
    cheat: 'Click the main H1 name heading 3× rapidly to cycle playful engineer titles.',
    actionLabel: 'Cycle alias',
  },
  {
    id: 'peek-bot',
    title: 'The Peeking Bot',
    difficulty: 'Playful',
    hint: 'Someone tiny lives in the bottom-right corner and whispers hints when clicked.',
    cheat: 'Click the peeking robot clinging to the bottom-right edge of the screen.',
    actionLabel: 'Say hi',
  },
  {
    id: 'blueprint-pulse',
    title: 'Blueprint Radar Pulse',
    difficulty: 'Playful',
    hint: 'Every section has a little green number tag like 01, 02, 03. Double-click one!',
    cheat: 'Double-click any monospace section index badge (e.g., 01, 02) on any page.',
    actionLabel: 'Pulse radar',
  },
  {
    id: 'wave-signal',
    title: 'Signal Switchboard',
    difficulty: 'Playful',
    hint: 'Head to the Contact page and hit any reaction chip on the live heartbeat console.',
    cheat: 'On /contact, click Wave, Ping API, or Coffee on the Live Telemetry card.',
    actionLabel: 'Go & wave',
  },
  {
    id: 'mini-terminal',
    title: 'Secret Shell',
    difficulty: 'Playful',
    hint: 'Every backend dev leaves a shell open. Try pressing Ctrl+K (or Cmd+K).',
    cheat: 'Press Ctrl+K / Cmd+K or click the >_ terminal icon in the top bar.',
    actionLabel: 'Open shell',
  },
  {
    id: 'matrix-mode',
    title: 'Phosphor Override',
    difficulty: 'Hidden',
    hint: 'Inside the secret terminal, type the name of a famous green-code sci-fi film.',
    cheat: 'Open the terminal (Ctrl+K) and enter: matrix',
    actionLabel: 'Toggle Matrix',
  },
  {
    id: 'party-code',
    title: 'Party-Pop Cheat Code',
    difficulty: 'Hidden',
    hint: 'Gamers know ↑↑↓↓←→←→BA. Shortcut: just type "party" anywhere on the page.',
    cheat: 'Type "party" outside inputs or enter the Konami code on your keyboard.',
    actionLabel: 'Fire confetti',
  },
  {
    id: 'console-egg',
    title: 'DevTools Whisper',
    difficulty: 'Hidden',
    hint: 'Curious devs open F12 Console — there is a tiny JS helper waiting for you.',
    cheat: 'Open Browser DevTools Console and run window.findSecret().',
    actionLabel: 'Run helper',
  },
];
