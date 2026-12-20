export type EggId =
  | 'ping-dot'
  | 'title-click'
  | 'peek-bot'
  | 'logo-hold'
  | 'footer-glyph'
  | 'mini-terminal'
  | 'matrix-mode'
  | 'party-code'
  | 'console-egg'
  | 'text-highlight'
  | 'tab-wanderer'
  | 'lost-packet';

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
    hint: 'Single-click the availability badge right above Parth’s name on Home.',
    cheat: 'Click the "Open to SWE internships & roles" pill above the main heading.',
    actionLabel: 'Check status',
  },
  {
    id: 'title-click',
    title: 'Secret Alias Cycle',
    difficulty: 'Easy',
    hint: 'Tap the big "Parth Thakre" heading 3 times quickly.',
    cheat: 'Triple-click the main H1 name heading on Home to cycle engineer aliases.',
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
    id: 'text-highlight',
    title: 'Copycat Catch',
    difficulty: 'Easy',
    hint: 'Try highlighting any sentence on the page with your cursor — someone notices!',
    cheat: 'Select/highlight at least 8 characters of text anywhere on the site.',
    actionLabel: 'Trigger catch',
  },
  {
    id: 'footer-glyph',
    title: 'Sneaky Footer Glyph',
    difficulty: 'Playful',
    hint: 'Look closely at the copyright line at the very bottom — one tiny symbol hides there.',
    cheat: 'Click the subtle π symbol tucked at the end of the footer copyright text.',
    actionLabel: 'Spot glyph',
  },
  {
    id: 'logo-hold',
    title: 'Hover-Hold Barrel Roll',
    difficulty: 'Playful',
    hint: 'Rest your cursor on the PT logo in the top-left corner and keep it there for 1 second.',
    cheat: 'Hover over the PT header monogram for 1 second to charge a 360° barrel roll.',
    actionLabel: 'Barrel roll',
  },
  {
    id: 'mini-terminal',
    title: 'Secret Shell',
    difficulty: 'Playful',
    hint: 'Every backend dev leaves a shell open. Try pressing Ctrl+K (or Cmd+K).',
    cheat: 'Press Ctrl+K / Cmd+K or click the >_ terminal button in the top bar.',
    actionLabel: 'Open shell',
  },
  {
    id: 'matrix-mode',
    title: 'Phosphor Override',
    difficulty: 'Hidden',
    hint: 'Inside the secret terminal, enter the name of a famous green-code sci-fi film.',
    cheat: 'Open the Ctrl+K shell and run: matrix',
    actionLabel: 'Toggle Matrix',
  },
  {
    id: 'party-code',
    title: 'Party-Pop Cheat Code',
    difficulty: 'Hidden',
    hint: 'Gamers know ↑↑↓↓←→←→BA. Shortcut: just type "party" anywhere on the page.',
    cheat: 'Enter the Konami code or type "party" outside input fields.',
    actionLabel: 'Fire cannons',
  },
  {
    id: 'tab-wanderer',
    title: 'Miss You Already',
    difficulty: 'Hidden',
    hint: 'Leave this browser tab for a second, watch the tab title, then come right back.',
    cheat: 'Switch to another tab (or minimize Chrome) and return to this portfolio tab.',
    actionLabel: 'Welcome back',
  },
  {
    id: 'lost-packet',
    title: '404 Voyager',
    difficulty: 'Hidden',
    hint: 'Try visiting a page that does not exist (like adding #/oops to the URL).',
    cheat: 'Navigate to #/lost (or any unknown hash route) to meet the 404 Lost Packet.',
    actionLabel: 'Visit 404',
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
