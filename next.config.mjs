import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants.js";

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
    transpilePackages: []
  };
};
