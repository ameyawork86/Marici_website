import type { NextConfig } from "next";
import path from "node:path";
const config: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: path.join(process.cwd(), ".."),
  transpilePackages: ["@helios/ui", "@helios/content-sdk", "@helios/seo"],
  poweredByHeader: false,
  async redirects() {
    return [
      ...[
        "general-inquiry",
        "request-for-services",
        "request-for-proposal",
        "talk-to-experts",
        "customer-stories-get-in-touch",
        "start-up",
        "product-platforms",
        "contact",
      ].map((slug) => ({
        source: `/${slug}`,
        destination: "/connect-with-us",
        permanent: true,
      })),
      {
        source: "/django-development-services",
        destination: "/python-development-services",
        permanent: true,
      },
      {
        source: "/dynamics-365",
        destination: "/microsoft-practice",
        permanent: true,
      },
      {
        source: "/sharepoint",
        destination: "/microsoft-practice",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          ...(process.env.SITE_INDEXABLE !== "true"
            ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]
            : []),
        ],
      },
    ];
  },
};
export default config;
