import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // dev_portfolio sits inside the freit repo; without this Next picks up freit's proxy.ts and config.
  turbopack: { root: path.resolve(__dirname) },
};

export default nextConfig;
