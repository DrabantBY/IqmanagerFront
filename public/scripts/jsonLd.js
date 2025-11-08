export const ORGANISATION_JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'IQ Manager',
  url: 'https://iqmanager.org',
  logo: {
    '@type': 'ImageObject',
    url: 'https://iqmanager.org/web-app-manifest-192x192.png',
    width: 192,
    height: 192,
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+8-800-775-85-66',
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
  image: 'https://iqmanager.org/static/office.jpg',
  url: 'https://iqmanager.org/contacts',
  telephone: '+8-800-775-85-66',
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
