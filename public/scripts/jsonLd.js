export const ORGANISATION_JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'IQ Manager',
  url: 'https://iqmanager.org',
  logo: {
    '@type': 'ImageObject',
    url: 'https://iqmanager.org/logo.png',
    width: 112,
    height: 112,
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+7-966-132-26-77',
      contactType: 'customer support',
      areaServed: 'RU',
      availableLanguage: ['ru'],
    },
  ],

  sameAs: [
    'https://t.me/iqmanager_org',
    'https://t.me/iqmanager',
    'https://www.tiktok.com/@iqmanager',
    'https://ok.ru/group/70000036951570',
    'https://vk.com/iq_manager_org',
    'https://www.youtube.com/@iq_manager_org',
  ],
});

export const BUSINESS_JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'IQ Manager (Москва)',
  image: 'https://iqmanager.org/office.webp',
  url: 'https://iqmanager.org/contacts',
  telephone: '+7-966-132-26-77',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'г. Москва',
    streetAddress: 'ул. Тимура Фрунзе, д. 20',
    postalCode: '119021',
    addressCountry: 'RU',
  },
  openingHours: 'Mo-Fr 10:00-18:00',
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 55.71417118613715,
    longitude: 37.66921307205599,
  },
});

export const BREADCRUMBS_JSON_LD = (pathname, links) =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: links.reduce(
      (acc, { label, href }, index) => {
        if (index === links.length - 1)
          acc.push({ '@type': 'ListItem', position: index + 2, name: label });
        else
          acc.push({
            '@type': 'ListItem',
            position: index + 2,
            name: label,
            item: `https://iqmanager.org/${pathname}${href}`,
          });

        return acc;
      },
      [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Главная',
          item: 'https://iqmanager.org',
        },
      ],
    ),
  });
