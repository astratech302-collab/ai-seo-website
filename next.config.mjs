/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "geobuild-admin-config.s3.ap-south-1.amazonaws.com",
        pathname: "/assets/website_assets/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
        ],
      },
    ];
  },
  // Legal pages were first published at /privacy and /terms.
  async redirects() {
    return [
      // Canonicalize www.geobuild.in -> geobuild.in with a permanent 301 redirect.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.geobuild.in" }],
        destination: "https://geobuild.in/:path*",
        statusCode: 301,
      },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/terms", destination: "/terms-and-conditions", permanent: true },
      // Hidden SEO service and agent pages point to AI Visibility. Blog posts link to some.
      // Temporary on purpose: remove these if AI_SEO_ENABLED is switched back on.
      ...["/services/ai-seo", "/services/technical-seo", "/agents/:slug"].map(
        (source) => ({ source, destination: "/products/ai-visibility", permanent: false })
      ),
    ];
  },
};

export default nextConfig;
