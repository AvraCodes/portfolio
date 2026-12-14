import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      // Routes and files from the previous site, so old links keep working.
      { source: "/projects", destination: "/#contents", permanent: true },
      { source: "/about", destination: "/#letter", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/blogs/:path*", destination: "/", permanent: true },
      { source: "/assets/resume/:file*", destination: "/avra-paul-resume.pdf", permanent: true },
    ];
  },
};

export default nextConfig;
