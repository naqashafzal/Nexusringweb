import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/reserve", destination: "https://www.kickstarter.com/projects/naqash/nexus-ring-the-physical-off-switch-for-distractions", permanent: false },
      { source: "/preorder", destination: "https://www.kickstarter.com/projects/naqash/nexus-ring-the-physical-off-switch-for-distractions", permanent: false },
    ];
  },
};

export default nextConfig;
