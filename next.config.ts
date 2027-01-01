import type { NextConfig } from "next";

// Everything comes from this site. Pages are static, so there is no nonce to give their inline scripts.
const policy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
];
const ancestors = "frame-ancestors 'self' https://vercel.com";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      // Routes and files from earlier versions of the site, so old links keep working.
      { source: "/projects", destination: "/#work", permanent: false },
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/blogs/:path*", destination: "/", permanent: true },
      { source: "/assets/resume/:file*", destination: "/avra-paul-resume.pdf", permanent: true },
      { source: "/work/:slug(job-queue|geodisha)", destination: "/#work", permanent: false },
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
          // Vercel adds its comment toolbar to previews, and next dev needs eval.
          { key: "Content-Security-Policy", value: (process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview" ? [...policy, ancestors] : [ancestors]).join("; ") },
        ],
      },
    ];
  },
};

export default nextConfig;
