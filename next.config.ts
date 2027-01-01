import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "ts", "tsx"],
  async redirects() {
    // Keep existing bookmarks useful while the Products page is paused.
    return [{ source: "/products/:path*", destination: "/work", permanent: false }];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
