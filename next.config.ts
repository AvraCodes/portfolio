import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      // Routes and files from the previous site, so old links keep working.
      { source: "/opengraph-image", destination: "/avra-paul-cover.png", permanent: true },
      { source: "/projects", destination: "/#contents", permanent: true },
      { source: "/about", destination: "/#letter", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/blogs/:path*", destination: "/", permanent: true },
      // Features that left the issue.
      { source: "/work/geodisha", destination: "/work/brewweb", permanent: true },
      { source: "/work/sidestep", destination: "/work/job-queue", permanent: true },
      { source: "/assets/resume/:file*", destination: "/avra-paul-resume.pdf", permanent: true },
    ];
  },
};

export default nextConfig;
