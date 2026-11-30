import type { NextConfig } from "next";

import { resolveBuildAppEnvironment } from "./lib/build-environment";

const buildAppEnvironment = resolveBuildAppEnvironment(process.env);

const deploymentSensitiveCacheHeaders = [
  { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
  { key: "CDN-Cache-Control", value: "no-store" },
  { key: "Cloudflare-CDN-Cache-Control", value: "no-store" },
];

// Freeze the environment into both prerendered output and the dynamic server bundle.
// This prevents runtime APP_ENV bindings from changing metadata for an existing artifact.
process.env.BUILD_APP_ENV = buildAppEnvironment;

const nextConfig: NextConfig = {
  async headers() {
    return ["/", "/games/mini-sudoku", "/games/nonogram", "/guides", "/guides/6x6-sudoku-single-candidate", "/guides/6x6-sudoku-conflicts", "/guides/6x6-sudoku-notes", "/guides/6x6-sudoku-hidden-single", "/guides/6x6-sudoku-naked-pairs", "/guides/6x6-sudoku-box-line", "/guides/6x6-sudoku-hidden-pairs", "/guides/mini-sudoku-save-progress", "/guides/6x6-sudoku-boxes", "/guides/mini-sudoku-keyboard-controls", "/guides/sudoku-single-candidate", "/guides/lexi-repeated-letters", "/privacy", "/robots.txt", "/sitemap.xml"].map((source) => ({
      source,
      headers: deploymentSensitiveCacheHeaders,
    }));
  },
  env: {
    BUILD_APP_ENV: buildAppEnvironment,
  },
  webpack(config, { webpack }) {
    config.plugins.push(
      new webpack.DefinePlugin({
        __PUZZGRIND_BUILD_APP_ENV__: JSON.stringify(buildAppEnvironment),
      }),
    );
    return config;
  },
  poweredByHeader: false,
  reactStrictMode: true,
  turbopack: {},
};

export default nextConfig;
