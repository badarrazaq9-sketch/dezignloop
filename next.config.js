/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  typescript: {
    ignoreBuildErrors: true,
  },

 experimental: {
  optimizePackageImports: ['lucide-react'],
},

  devIndicators: {
    buildActivity: false,
  },

  // === IMAGE OPTIMIZATION ===
  images: {
    // Allow external hosts (Unsplash, etc.)
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
        pathname: '/**',
      },
    ],

    // Enable modern formats
    formats: ['image/avif', 'image/webp'],

    // Better caching for images
    minimumCacheTTL: 60,

    // Image sizes
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],

  },

  // Remove deprecated options:
  poweredByHeader: false,
  // Remove: swcMinify (automatically enabled)
  // Remove: productionBrowserSourceMaps (use env variable if needed)

  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Cache-Control', value: 'no-store' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
          { key: 'Content-Security-Policy-Report-Only', value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https://*.supabase.co https://www.google-analytics.com; frame-ancestors 'self'; base-uri 'self'; form-action 'self'" },
        ],
      },
    ];
  },

  // === PERMANENT REDIRECTS ===
  // Legacy URLs that were published in the sitemap / page canonicals but never
  // existed as routes. Each one now lands on its real page. Added 2026-10-22
  // for the GSC indexing fix; safe to remove once Google drops the old URLs.
  async redirects() {
    return [
      { source: '/privacy', destination: '/privacy-policy', permanent: true },
      { source: '/refund', destination: '/refund-policy', permanent: true },
      { source: '/terms', destination: '/terms-of-services', permanent: true },
      { source: '/services/mascot-logo-design', destination: '/services/mascot-logo', permanent: true },
      { source: '/services/threed-logo', destination: '/services/ThreeDlogo', permanent: true },
      { source: '/mascot-logo-design', destination: '/services/mascot-logo', permanent: true },
      { source: '/threed-logo', destination: '/services/ThreeDlogo', permanent: true },
    ];
  },
};

module.exports = nextConfig;