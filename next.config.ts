import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
    ]}];
  },
  async redirects() {
    return [
      { source: "/explore/reference/glossary", destination: "/glossary/", permanent: true },
      { source: "/explore/reference/glossary/", destination: "/glossary/", permanent: true },
    ];
  },
};
export default nextConfig;
