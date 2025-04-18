const langs = [
  'ar', 'az', 'be', 'bg', 'da', 'de', 'el', 'en', 'et', 'fi', 'fr', 'ga', 'hr',
  'hu', 'hy', 'it', 'ja', 'kk', 'ky', 'lv', 'mo', 'mt', 'nl', 'pl', 'pt', 'ro',
  'sc', 'sk', 'sl', 'sv', 'tg', 'th', 'tk', 'uk', 'uz', 'zh',
];

const exclude = langs.flatMap((lang) => [`/${lang}`, `/${lang}/*`]);

module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.iqmanager.org',
  generateRobotsTxt: true,
  exclude: [
    ...exclude,
    '/404',
    '/backoffice',
    '/basket',
    '/clientoffice',
    '/cmspage',
    '/search',
    '/server-sitemap.xml',
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        disallow: ['/clientoffice/', '/backoffice/', '/basket/', '/favorites/'],
      },
    ],
    additionalSitemaps: [
      `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.iqmanager.org'}/server-sitemap.xml`,
    ],
  },
};
