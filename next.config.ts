import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Resumes already sent out link to the old address.
  redirects: async () => [
    { source: "/work/aspen-os", destination: "/work/teamwell", permanent: true },
  ],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [55, 75],
  },
};

export default nextConfig;
