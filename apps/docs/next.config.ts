import type { NextConfig } from "next";

// A static export: CloudFront serves the files and maps clean URLs to them.
const nextConfig: NextConfig = {
  output: "export",
  // The sidebar keeps the theme setting in the bottom-left corner.
  devIndicators: { position: "bottom-right" },
};

export default nextConfig;
