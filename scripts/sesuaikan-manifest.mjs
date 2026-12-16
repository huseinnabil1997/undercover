// Manifest PWA (public/manifest.webmanifest) memakai path absolut /undercover/ untuk GitHub Pages.
// Kalau build tanpa basePath (Vercel, root domain), path itu diganti menjadi / di hasil build.
// Build Pages (basePath /undercover) tidak disentuh, jadi hasilnya sama persis.
// Aturan basePath harus sama dengan next.config.ts.
import { readFileSync, writeFileSync } from 'node:fs';

function tentukanBasePath() {
  const eksplisit = process.env.NEXT_PUBLIC_BASE_PATH;
  if (eksplisit !== undefined) return eksplisit.replace(/\/+$/, '');
  return process.env.VERCEL ? '' : '/undercover';
}

const base = tentukanBasePath();
if (base !== '') {
  console.log(`manifest: basePath ${base}, tidak diubah`);
} else {
  const berkas = 'out/manifest.webmanifest';
  const isi = readFileSync(berkas, 'utf8');
  writeFileSync(berkas, isi.replaceAll('"/undercover/', '"/'));
  console.log('manifest: basePath kosong, path /undercover/ diganti /');
}
