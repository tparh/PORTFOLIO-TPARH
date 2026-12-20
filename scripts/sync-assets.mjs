import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');

fs.mkdirSync(publicDir, { recursive: true });

// Sync drop-in root files into public/ whenever present in the repo root.
// Parth.jpg & VNIT CERTIFICATE.pdf live directly in public/ so root stays clean.
const assetMappings = [
  { candidates: ['RESUME.pdf', 'resume.pdf', 'Resume.pdf'], target: 'resume.pdf' },
  { candidates: ['Parth.jpg', 'parth.jpg', 'Parth.jpeg', 'Parth.png'], target: 'parth.jpg' },
  { candidates: ['VNIT CERTIFICATE.pdf', 'vnit-certificate.pdf', 'certificate.pdf'], target: 'vnit-certificate.pdf' },
];

for (const { candidates, target } of assetMappings) {
  const dest = path.join(publicDir, target);
  const found = candidates.find((name) => fs.existsSync(path.join(rootDir, name)));
  if (found) {
    const src = path.join(rootDir, found);
    const shouldCopy =
      !fs.existsSync(dest) ||
      fs.statSync(src).mtimeMs > fs.statSync(dest).mtimeMs ||
      fs.statSync(src).size !== fs.statSync(dest).size;
    if (shouldCopy) {
      fs.copyFileSync(src, dest);
      console.log(`[sync-assets] Copied ${found} -> public/${target}`);
    }
  }
}
