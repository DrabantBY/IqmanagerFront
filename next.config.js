const { i18n } = require('./next-i18next.config');
const withMDX = require('@next/mdx')({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
    // providerImportSource: "@mdx-js/react",
  },
});

module.exports = withMDX({
  i18n,
  output: 'standalone',
  images: {
    domains: [
      'img.youtube.com',
      'iqmanager.org',
      'www.iqmanager.org',
      'localhost',
      '87.242.107.81',
      'rutube.ru',
      '91.197.98.105',
    ],
  },
  pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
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
  webpack(config, { isServer }) {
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
});
