import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["pg"],
  experimental: {
    agentUpgrade: "security",
  },
  async rewrites() {
    const backendUrl = process.env.EVENTLIST_BACKEND_URL?.trim();
    if (!backendUrl) {
      return [];
    }

    return [
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
  allowedDevOrigins: ["192.168.1.4"],
};

export default nextConfig;
