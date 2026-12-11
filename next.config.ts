import type { NextConfig } from "next";

const config: NextConfig = {
  async redirects() {
    return [
      { source: "/index.html", destination: "/", statusCode: 301 },
      { source: "/services.html", destination: "/services", statusCode: 301 },
      { source: "/realisations.html", destination: "/realisations", statusCode: 301 },
      { source: "/contact.html", destination: "/contact", statusCode: 301 },
      { source: "/cgv.html", destination: "/cgv", statusCode: 301 },
    ];
  },
  async rewrites() {
    return [
      {
        source:
          "/:icon(apple-icon-.*\\.png|android-icon-.*\\.png|favicon.*\\.(?:ico|png)|ms-icon-.*\\.png|manifest\\.json)",
        destination: "/assets/:icon",
      },
    ];
  },
};

export default config;
