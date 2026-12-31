import type { NextConfig } from 'next';

const NODE_ENV = process.env.NODE_ENV ?? 'development';

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
      '*.md': {
        loaders: ['raw-loader'],
        as: '*.js',
      },
    },
  },

  output: 'export',
  trailingSlash: true,
  transpilePackages: ['@awesome-psychology/data', 'marked'],
  // GitHub Pages project site lives under /awesome-psychology/
  basePath: NODE_ENV === 'production' ? '/awesome-psychology' : '',
  assetPrefix: NODE_ENV === 'production' ? '/awesome-psychology' : '',
  images: { unoptimized: true },
};

export default nextConfig;
