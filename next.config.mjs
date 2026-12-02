import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants.js";

/** Switch to true once a Report-Only pass over every page shows no violations. */
const ENFORCE_CSP = false;

// `'unsafe-inline'` covers Next's inline bootstrap and the theme script (nonces would make every page dynamic) and Emotion's runtime style tags.
// `upgrade-insecure-requests` is added only when enforcing, because browsers ignore it in Report-Only.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com",
  "font-src 'self'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(ENFORCE_CSP ? ["upgrade-insecure-requests"] : [])
].join("; ");

// Strict-Transport-Security is not set here: Vercel sends it.
const securityHeaders = [
  {
    key: ENFORCE_CSP ? "Content-Security-Policy" : "Content-Security-Policy-Report-Only",
    value: csp
  },
  {
    key: "X-Frame-Options",
    value: "DENY"
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff"
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin"
  },
  {
    key: "Permissions-Policy",
    value: "geolocation=(), microphone=(), camera=()"
  }
];

/** @type {(phase: string) => Promise<import('next').NextConfig>} */
export default async (phase) => {
  // Velite compiles the content before Next starts; it keeps watching in dev.
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;
  if (!process.env.VELITE_STARTED && (isDev || phase === PHASE_PRODUCTION_BUILD)) {
    process.env.VELITE_STARTED = "1";
    const { build } = await import("velite");
    await build({ watch: isDev, clean: !isDev });
  }

  return {
    experimental: {
      optimizePackageImports: ["@chakra-ui/react"]
    },
    images: {
      remotePatterns: [
        {
          hostname: "images.unsplash.com",
          pathname: "/**",
          protocol: "https"
        }
      ]
    },
    // The dev server needs `unsafe-eval` and a WebSocket, so headers apply to built output only.
    ...(isDev ? {} : {
      headers: async () => [
        {
          source: "/(.*)",
          headers: securityHeaders
        }
      ]
    }),
    transpilePackages: []
  };
};
