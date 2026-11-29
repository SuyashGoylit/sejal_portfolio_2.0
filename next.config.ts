import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // react-pdf (used to render work-sample PDFs at build) doesn't bundle cleanly.
  serverExternalPackages: ["@react-pdf/renderer"],
};

export default nextConfig;
