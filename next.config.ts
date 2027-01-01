import type { NextConfig } from 'next'

// A single static page: exported HTML, no server, no image optimiser. Netlify
// serves `out/` from its CDN and one function handles the email capture.
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: false,
  reactStrictMode: true,
  // The footer's first year (lib/copyright-year.mts): Jamaica's year when the
  // page is built, the same in the HTML and in the browser's code.
  env: { MAPL_BUILD_YEAR: String(new Date(Date.now() - 5 * 60 * 60 * 1000).getUTCFullYear()) },
}

export default nextConfig
