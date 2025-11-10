import path from "node:path";
import type { NextConfig } from "next";

const coverageEnabled = process.env.COVERAGE === "true";

const nextConfig: NextConfig = {
  reactCompiler: true,
};

if (coverageEnabled) {
  nextConfig.webpack = (config, { isServer }) => {
    if (!isServer) {
      config.module.rules.push({
        test: /\.[jt]sx?$/,
        include: [path.resolve(__dirname, "src")],
        enforce: "post",
        use: [
          {
            loader: "istanbul-instrumenter-loader",
            options: {
              esModules: true,
            },
          },
        ],
      });
    }

    return config;
  };
}

export default nextConfig;
