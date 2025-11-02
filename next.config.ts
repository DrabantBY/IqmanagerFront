import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'iqmanager.org',
      },
      {
        protocol: 'https',
        hostname: 'www.iqmanager.org',
      },
      {
        protocol: 'https',
        hostname: 'rutube.ru',
      },

      {
        protocol: 'https',
        hostname: 'preview.rutube.ru',
      },

      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },

      {
        protocol: 'http',
        hostname: 'localhost',
      },

      {
        protocol: 'http',
        hostname: '95.163.228.198',
      },
    ],
  },

  async headers() {
    return [
      {
        source: '/fonts/inter-var-latin.woff2',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      issuer: /\.(js|ts)x?$/,
      use: [
        {
          loader: '@svgr/webpack',
          options: {
            icon: true,
            svgoConfig: {
              plugins: [
                {
                  name: 'convertColors',
                  params: { currentColor: true },
                },
              ],
            },
          },
        },
      ],
    });

    return config;
  },
};

export default nextConfig;
