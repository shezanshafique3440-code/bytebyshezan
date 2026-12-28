import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Writes /guides/x/index.html, which any static host serves without rewrites.
  trailingSlash: true,
};

export default nextConfig;
