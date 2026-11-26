import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  output: 'export',
  trailingSlash: true,
  turbopack: {},
  images: {
    unoptimized: true,
    localPatterns: [
      {
        pathname: "/horsecoder-storage/**",
      },
    ],
  },
  async rewrites() {
    if (process.env.NODE_ENV !== "development") return [];
    const services = ["mall-dialogue", "app-im", "horsecoder-storage", "horsecoder-identity", "horsecoder-pay"] as const;
    return services.flatMap((service) => {
      const base = process.env[`PROXY_${service.toUpperCase().replaceAll('-', '_')}`];
      return base ? [{ source: `/${service}/:path*`, destination: `${base.replace(/\/$/, '')}/:path*` }] : [];
    });
  },
};

export default nextConfig;