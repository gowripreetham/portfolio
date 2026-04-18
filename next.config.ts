import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repo = "/portfolio";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: isGitHubPages ? repo : "",
  assetPrefix: isGitHubPages ? `${repo}/` : "",
};

export default nextConfig;
