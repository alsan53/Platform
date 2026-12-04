import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  async rewrites() {
    const backendUrl = process.env.EVENTLIST_BACKEND_URL || "http://localhost:4300";

    return [
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
  allowedDevOrigins: ["192.168.1.6"],
};

export default nextConfig;
