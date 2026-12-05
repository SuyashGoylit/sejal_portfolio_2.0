import type { NextConfig } from "next";
import { site } from "./lib/site";

const nextConfig: NextConfig = {
  // react-pdf (used to render work-sample PDFs at build) doesn't bundle cleanly.
  serverExternalPackages: ["@react-pdf/renderer"],
  // Backstop for browsers/webviews that ignore the <a download> attribute.
  async headers() {
    return [
      {
        source: site.resume.href,
        headers: [
          {
            key: "Content-Disposition",
            value: `attachment; filename="${site.resume.filename}"`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
