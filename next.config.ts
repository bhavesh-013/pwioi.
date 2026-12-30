import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/showcase",
        destination: "/rockstars",
        permanent: true,
      },
      {
        source: "/students/soh",
        destination: "/academics",
        permanent: true,
      },
      {
        source: "/students/soh/:path*",
        destination: "/academics",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
