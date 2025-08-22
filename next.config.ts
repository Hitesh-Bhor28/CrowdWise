import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
        port: "",
        pathname: "/**",
      },
    ],
  },
  webpack: (config) => {
    // ✅ Prevent Webpack from trying to bundle certain Node-only modules
    config.externals.push({
      handlebars: "commonjs handlebars",
      "@opentelemetry/exporter-jaeger": "commonjs @opentelemetry/exporter-jaeger",
      "@genkit-ai/firebase": "commonjs @genkit-ai/firebase",
    });

    return config;
  },
};

export default nextConfig;
