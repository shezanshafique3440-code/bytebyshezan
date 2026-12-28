import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Writes /guides/x/index.html, which any static host serves without rewrites.
  trailingSlash: true,
  // Stops "next dev" from adding an AGENTS.md file to the repository.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
