import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // redirects: async () => [
  //   { source: '/', destination: '/login', permanent: false },
  // ],
   images: {
    remotePatterns: [new URL('https://picsum.photos/200')],
  },
};

export default nextConfig;
