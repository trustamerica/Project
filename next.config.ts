import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for Cloudflare Pages: `next build` emits plain HTML/CSS/JS to /out
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
