import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html>
      <Head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="mobile-web-app-capable" content="yes" />

        <link rel="icon" href="/favicon-new.ico?v=2" type="image/x-icon" />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32-new.png?v=2"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16-new.png?v=2"
        />
      </Head>
      <body>
        <Main />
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
        <NextScript />
      </body>
    </Html>
  );
}
