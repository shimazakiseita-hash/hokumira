import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
    const supportersRedirect = {
      source: "/supporters",
      destination: "/about#supporters",
      permanent: false,
    };
    if (!siteUrl) return [supportersRedirect];

    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "hokumira.vercel.app" }],
        destination: `${siteUrl}/:path*`,
        permanent: true,
      },
      supportersRedirect,
    ];
  },
};

export default nextConfig;
