import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Builds a plain static site into ./out — deploy that folder anywhere.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
