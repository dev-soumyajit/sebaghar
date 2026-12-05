import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // dev only: let phones on the same Wi-Fi open the dev server (http://192.168.x.x:3000)
  // with JavaScript working; without this Next.js blocks the dev scripts and the
  // banner carousel and navbar look broken there. Has no effect on the live site.
  allowedDevOrigins: ["192.168.*.*"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
