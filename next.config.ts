import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [50, 60, 65, 75],
    deviceSizes: [360, 480, 640, 720, 828, 1080, 1280, 1600, 1920],
  },
  poweredByHeader: false,
  experimental: {
    // @ts-ignore
    agentUpgrade: "security",
    globalNotFound: true,
  },
};

export default nextConfig;
