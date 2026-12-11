import fs from 'node:fs';
import path from 'node:path';

// Sprawdza w czasie budowania, czy zdjęcie zostało wgrane do public/zdjecia/.
// Jeśli tak – strona pokaże zdjęcie, jeśli nie – elegancką ramkę-zaślepkę.
export function photoExists(file: string): boolean {
  return fs.existsSync(path.join(process.cwd(), 'public', 'zdjecia', file));
}
