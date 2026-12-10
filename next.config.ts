import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGitHubPages ? "/essai" : "";

const nextConfig: NextConfig = {
  ...(isGitHubPages ? { output: "export", basePath } : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    qualities: [75, 82, 88, 90],
    unoptimized: isGitHubPages,
  },
  reactStrictMode: true,
};

export default nextConfig;
