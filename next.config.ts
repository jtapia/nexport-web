import type { NextConfig } from "next";

// Served under jtapia.dev/nexport via a Cloudflare route (see README).
// basePath makes Next emit every asset/link under /nexport so nothing
// 404s when the site is not at the domain root. assetPrefix keeps _next/*
// chunks on the same prefix.
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/nexport",
  assetPrefix: "/nexport",
  images: { unoptimized: true },
  trailingSlash: true,
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
