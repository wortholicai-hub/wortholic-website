/** @type {import('next').NextConfig} */
const isDevelopment = process.env.NODE_ENV !== "production";

// Script origins required by Vercel Analytics / Speed Insights and GA4.
const analyticsHosts = [
  "https://va.vercel-scripts.com",
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
];

const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // Analytics hosts are allowlisted explicitly rather than opening this up
      // to a blanket https:, so the policy stays tight.
      `script-src 'self' 'unsafe-inline' ${analyticsHosts.join(" ")}${isDevelopment ? " 'unsafe-eval'" : ""}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "connect-src 'self' https:",
      "media-src 'self' https:",
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "upgrade-insecure-requests",
    ].join("; "),
  },
];

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        port: "",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "www.automationanywhere.com",
      },
      {
        protocol: "https",
        hostname: "www.blueprism.com",
      },
      {
        protocol: "https",
        hostname: "www.pega.com",
      },
      {
        protocol: "https",
        hostname: "kissflow.com",
      },
      {
        protocol: "https",
        hostname: "www.tungstenautomation.com",
      },
    ],
  },
  // Enable compression
  compress: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      // The internship programme was retired. These URLs are indexed by
      // Google, so redirect rather than 404. Remove these entries if the
      // programme ever comes back.
      {
        source: "/internships",
        destination: "/",
        permanent: true,
      },
      {
        source: "/internships/:slug",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
