import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required by Next.js to handle static image imports
  // For more info: https://nextjs.org/docs/api-reference/next/image#importing-images
  // images: {
  //   domains: ['example.com'], // Add your image domains here if using external images
  // },
  // webpack(config) {
  //   config.module.rules.push({
  //     test: /\.(png|jpe?g|gif|svg)$/i,
  //     use: [
  //       {
  //         loader: 'file-loader',
  //         options: {
  //           publicPath: '/_next/static/images/',
  //           outputPath: 'static/images/',
  //           name: '[name].[hash].[ext]',
  //           esModule: false, // Important for CommonJS compatibility
  //         },
  //       },
  //     ],
  //   });
  //   return config;
  // },
  // The above webpack configuration is usually not needed for Next.js 10+ for basic image imports
  // Next.js 10+ automatically handles static image imports if you use the Image component
  // and place images in the `public` directory or import them directly.
  // This configuration is usually for custom image handling or older Next.js versions.


  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.dicebear.com",
      },
    ],
  },
};

export default nextConfig;
