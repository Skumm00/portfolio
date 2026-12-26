// GitHub Pages serves the site from /portfolio until a custom domain is set.
// The deploy workflow fills in NEXT_PUBLIC_BASE_PATH (empty on a custom domain).
/** @type {import('next').NextConfig} */
module.exports = {
  output: 'export',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  images: { unoptimized: true },
};
