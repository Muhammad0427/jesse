import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/hospitals", destination: "/for-hospital", permanent: true },
      { source: "/carriers", destination: "/insurance-companies", permanent: true },
      { source: "/pricing", destination: "/contact", permanent: false },
      // The previous medreview24.com had a blog index with no articles behind it.
      { source: "/blogs", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
