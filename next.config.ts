import type { NextConfig } from "next";
import { getApps } from "./src/lib/app-docs";

const nextConfig: NextConfig = {
  /**
   * Gives HTML policy files a clean URL:
   * public/<app>/privacy-policy.html -> /<app>/privacy-policy
   * (Markdown files are rendered by src/app/[app]/[doc]/page.tsx instead.)
   */
  async rewrites() {
    return getApps().flatMap((app) =>
      app.docs
        .filter((doc) => doc.format === "html")
        .map((doc) => ({ source: doc.href, destination: doc.publicPath }))
    );
  },
};

export default nextConfig;
