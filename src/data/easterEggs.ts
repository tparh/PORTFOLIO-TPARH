export type EggId =
  | 'ping-dot'
  | 'title-click'
  | 'peek-bot'
  | 'logo-combo'
  | 'footer-glyph'
  | 'mini-terminal'
  | 'sudo-hire'
  | 'coffee-brew'
  | 'barrel-roll'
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
    title: 'Live Status Check',
    difficulty: 'Easy',
    hint: 'Click the availability badge sitting right above Parth’s name on Home.',
    cheat: 'Click the "Open to SWE internships & roles" pill above the main heading.',
    actionLabel: 'Check status',
  },
  {
    id: 'title-click',
    title: 'Secret Alias Cycle',
    difficulty: 'Easy',
    hint: 'Tap the big "Parth Thakre" name on the Home page 3 times quickly.',
    cheat: 'Click the main H1 name heading 3× rapidly to cycle playful engineer titles.',
    actionLabel: 'Cycle alias',
  },
  {
    id: 'peek-bot',
    title: 'The Peeking Bot',
    difficulty: 'Easy',
    hint: 'Someone tiny lives in the bottom-right corner and whispers hints when clicked.',
    cheat: 'Click the peeking robot clinging to the bottom-right edge of the screen.',
    actionLabel: 'Say hi',
  },
  {
    id: 'logo-combo',
    title: 'Logo Combo',
    difficulty: 'Easy',
    hint: 'Tap the PT monogram in the top-left corner 3 times fast.',
    cheat: 'Click the PT header logo 3× rapidly to trigger a combo spin & burst.',
    actionLabel: 'Spin logo',
  },
  {
    id: 'footer-glyph',
    title: 'Sneaky Footer Glyph',
    difficulty: 'Playful',
    hint: 'Look closely at the very bottom copyright line — one tiny symbol doesn’t belong.',
    cheat: 'Click the small subtle π symbol at the end of the footer copyright text.',
    actionLabel: 'Click glyph',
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
    id: 'sudo-hire',
    title: 'Root Access',
    difficulty: 'Playful',
    hint: 'Open the Ctrl+K shell and politely ask with elevated privileges to hire Parth.',
    cheat: 'Open the terminal (Ctrl+K) and run: sudo hire',
    actionLabel: 'Grant sudo',
  },
  {
    id: 'coffee-brew',
    title: 'Midnight Brew',
    difficulty: 'Playful',
    hint: 'Developers run on a certain dark beverage. Try typing its name anywhere!',
    cheat: 'Type "coffee" outside input fields (or inside the secret terminal).',
    actionLabel: 'Brew coffee',
  },
  {
    id: 'barrel-roll',
    title: 'Do a Barrel Roll',
    difficulty: 'Hidden',
    hint: 'Classic web trick: try typing a 4-letter acrobatic word anywhere on the page.',
    cheat: 'Type "flip" outside inputs (or run "flip" inside the secret terminal).',
    actionLabel: 'Barrel roll',
  },
  {
    id: 'matrix-mode',
    title: 'Phosphor Override',
    difficulty: 'Hidden',
    hint: 'Inside the secret terminal, enter the name of a famous green-code sci-fi film.',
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
