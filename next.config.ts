import type { NextConfig } from "next";

const githubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
};

if (githubPages) {
  nextConfig.output = "export";
  nextConfig.basePath = "/adhavan-showcase-HorizontalScroll";
  nextConfig.trailingSlash = true;
  nextConfig.images = { unoptimized: true };
}

export default nextConfig;
