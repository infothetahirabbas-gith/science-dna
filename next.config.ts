import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/explore/reference/glossary", destination: "/glossary/", permanent: true },
      { source: "/explore/reference/glossary/", destination: "/glossary/", permanent: true },
    ];
  },
};
export default nextConfig;
