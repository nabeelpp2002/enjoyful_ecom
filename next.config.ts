import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Use process.cwd() so this works on any OS and in CI — not just Windows.
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "enjoyfullife.com" }],
        destination: "https://www.enjoyfullife.com/:path*",
        permanent: true,
      },
      {
        source: "/shop",
        destination: "/category/all",
        permanent: true,
      },
      {
        source: '/category',
        destination: '/category/all',
        permanent: true,
      },
      {
        source: '/category/home',
        destination: '/category/home-care',
        permanent: true,
      },
      {
        source: "/product/sweet-vanilla-handwash-500ml",
        destination: "/product/sweet-vanilla-handwash",
        permanent: true,
      },
    ];
  },
  outputFileTracingRoot: process.cwd(),
  compress: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    // Exact 1x/2x widths for the 86px and 100px mobile category tiles keep
    // browsers from downloading the next oversized default candidate.
    imageSizes: [32, 48, 64, 86, 96, 100, 128, 172, 192, 200, 256, 300, 384],
    // Product/category filenames are stable. Cache generated variants for a
    // month so repeat visitors do not revalidate the same optimized images.
    minimumCacheTTL: 2592000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "www.google.com",
      },
    ],
  },
  async headers() {
    return [
      {
        // These carousel files are compressed WebP assets and are requested
        // directly, so let browsers/CDNs reuse them instead of downloading or
        // re-encoding them on repeat visits.
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Google Identity Services opens its account chooser in a separate
          // origin. This keeps opener isolation while allowing that popup.
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
