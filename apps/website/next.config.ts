import type { NextConfig } from "next";
import { env } from "@rulefy/config";
import path from "path";

const nextConfig: NextConfig = {
  /* config options here */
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
  outputFileTracingRoot: path.join(import.meta.dirname, "../../"),

  rewrites: async () => {
    return [
      {
        source: "/api/:path*",
        destination: env.API_URL + ":path*",
      },
    ];
  }
};

export default nextConfig;
