/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  async headers() {
    return [
  //     {
  //       source: "/(.*)", // apply to all routes
  //       headers: [
  //         {
  //           key: "Content-Security-Policy",
  //           value:
  //             "default-src 'self'; " +
  // "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://vercel.live https://maps.googleapis.com; " +
  // "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
  // "font-src 'self' https://fonts.gstatic.com; " +
  // "img-src 'self' data: https://www.google-analytics.com https://maps.gstatic.com https://maps.googleapis.com; " +
  // "connect-src 'self' https://www.google-analytics.com https://vercel.live https://maps.googleapis.com; " +
  // "frame-src https://vercel.live https://www.google.com https://www.google.com/maps; " +
  // "object-src 'none'; " +
  // "frame-ancestors 'none';"

  //         },
  //         {
  //           key: "X-Content-Type-Options",
  //           value: "nosniff",
  //         },
  //         {
  //           key: "X-Frame-Options",
  //           value: "DENY",
  //         },
  //         {
  //           key: "Referrer-Policy",
  //           value: "no-referrer",
  //         },
  //         {
  //           key: "Strict-Transport-Security",
  //           value: "max-age=63072000; includeSubDomains; preload",
  //         },
  //         {
  //           key: "Permissions-Policy",
  //           value: "camera=(), microphone=(), geolocation=()",
  //         },
  //       ],
  //     },
    ];
  },

  webpack(config, { isServer }) {
    // 👇 Obfuscation plugin (optional, mild)
    if (!isServer) {
      config.optimization.minimize = true;
      config.optimization.minimizer = [
        // Next.js already uses TerserPlugin, but we ensure it aggressively mangles
        new (require('terser-webpack-plugin'))({
          terserOptions: {
            compress: true,
            mangle: true, // strong minification
            format: {
              comments: false,
            },
          },
          extractComments: false,
        }),
      ];
    }

    return config;
  },
};

module.exports = nextConfig;

