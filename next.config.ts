import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      // Routes and files from earlier versions of the site, so old links keep working.
      { source: "/projects", destination: "/#work", permanent: false },
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/blogs/:path*", destination: "/", permanent: true },
      { source: "/assets/resume/:file*", destination: "/avra-paul-resume.pdf", permanent: true },
      // alvyn, brewweb and skynet leave this list when their new case pages exist.
      { source: "/work/:slug(job-queue|geodisha|alvyn|brewweb|skynet)", destination: "/#work", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self' https://vercel.com" },
        ],
      },
    ];
  },
};

export default nextConfig;
