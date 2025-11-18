import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    appDir: true,
  },
  images: {
    domains: [
      "images.unsplash.com",
      "your-project.supabase.co" // replace with your real Supabase domain
    ],
  },
};

export default nextConfig;
