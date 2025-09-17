/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  assetPrefix: "/exp2-static",
  transpilePackages: ["@workspace/ui"],
  eslint: {
    ignoreDuringBuilds: true,
  },
  turbopack: {
    // Example: adding an alias and custom file extension
    resolveAlias: {
      underscore: "lodash",
    },
    resolveExtensions: [".mdx", ".tsx", ".ts", ".jsx", ".js", ".json"],
  },
  experimental: {
    staleTimes: {
      dynamic: 30,
    },
    optimizePackageImports: ["data-fns", "lucide-react", "recharts"],
  },

  // Turbopack configuration (stable)
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },

  // Server external packages
  serverExternalPackages: [
    "@browserbasehq/stagehand",
    "playwright",
    "playwright-core",
    "electron",
    "chromium-bidi",
    "fsevents",
  ],

  webpack: (config, { dev, isServer }) => {
    // Only include these modules in the server build
    if (!isServer) {
      // Create an array of server-only packages
      const serverOnlyPackages = [
        "@browserbasehq/stagehand",
        "playwright",
        "playwright-core",
        "fsevents",
        "electron",
        "chromium-bidi",
      ];

      // Create a regex pattern for all server packages
      const serverPackagesRegex = new RegExp(
        `node_modules[/\\\\](${serverOnlyPackages.join("|")})([/\\\\]|$)`
      );

      // Add a rule to handle server-only modules
      config.module.rules.push({
        test: serverPackagesRegex,
        use: "null-loader",
      });

      // Also explicitly exclude from client bundles via alias
      config.resolve.alias = {
        ...config.resolve.alias,
        ...serverOnlyPackages.reduce((acc, pkg) => {
          acc[pkg] = false;
          return acc;
        }, {}),
      };
    }

    // Optimize bundle size
    config.optimization = {
      ...config.optimization,
      minimize: !dev,
      moduleIds: "deterministic",
      splitChunks: {
        chunks: "all",
        cacheGroups: {
          vendors: {
            test: /[\\/]node_modules[\\/]/,
            priority: -10,
            reuseExistingChunk: true,
          },
        },
      },
    };

    return config;
  },

  // Production optimizations
  ...(process.env.NODE_ENV === "production" && {
    compiler: {
      removeConsole: process.env.NODE_ENV === "production",
    },
  }),
};

module.exports = nextConfig;
