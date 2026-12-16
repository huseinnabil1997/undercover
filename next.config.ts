import type { NextConfig } from 'next';

// GitHub Pages menyajikan situs di /undercover, Vercel di root domain.
// Urutan: NEXT_PUBLIC_BASE_PATH eksplisit (boleh string kosong) > deteksi VERCEL (diisi otomatis oleh Vercel) > /undercover.
function tentukanBasePath(): string {
  const eksplisit = process.env.NEXT_PUBLIC_BASE_PATH;
  if (eksplisit !== undefined) return eksplisit.replace(/\/+$/, '');
  return process.env.VERCEL ? '' : '/undercover';
}

const basePath = tentukanBasePath();

const nextConfig: NextConfig = {
  output: 'export',
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
