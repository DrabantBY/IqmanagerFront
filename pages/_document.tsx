import Document, { Html, Head, Main, NextScript } from 'next/document';
import Script from 'next/script';

import { ORGANISATION_JSON_LD } from 'public/scripts/jsonLd';

class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const initialProps = await Document.getInitialProps(ctx);
    return { ...initialProps };
  }

  render() {
    return (
      <Html>
        <Head>
          <Script strategy="afterInteractive" src="/scripts/marquiz.js" />
          <Script strategy="afterInteractive" src="/scripts/mailru.js" />
          <Script strategy="afterInteractive" src="/scripts/yandex.js" />
          <noscript>
            <img
              src="https://mc.yandex.ru/watch/50062642"
              style={{ position: 'absolute', left: '-9999px' }}
              alt=""
            />
          </noscript>

          <noscript>
            <img
              src="https://top-fwz1.mail.ru/counter?id=3685877;js=na"
              style={{ position: 'absolute', left: '-9999px' }}
              alt=""
            />
          </noscript>
        </Head>
        <body>
          <Main />
          <NextScript />
          <Script strategy="afterInteractive" src="/scripts/widjet.js" />
          <Script strategy="afterInteractive" src="/scripts/roistat.js" />
          <Script
            strategy="afterInteractive"
            src="https://gettotop.ru/analytics/track_utm.js"
          />
          <Script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: ORGANISATION_JSON_LD,
            }}
          />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
