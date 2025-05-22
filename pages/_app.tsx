import '../styles/global.css';
import 'tailwindcss/tailwind.css';
import { Provider } from 'react-redux';
import { appWithTranslation } from 'next-i18next';
import type { AppProps } from 'next/app';
import { wrapper } from '../store/store';
import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { YMaps } from '@pbe/react-yandex-maps';
import ErrorContainer from '../components/UI/Errors/ErrorContainer';
import { EmojiSadIcon } from '@heroicons/react/outline';
import { ClientLayout } from '../components/Layout/ClientLayout';
import Head from 'next/head';
import { AdminLayout } from '../components/Layout/AdminLayout';

const App = ({ Component, ...rest }: AppProps) => {
  const { store, props } = wrapper.useWrappedStore(rest);
  const { asPath, query, isReady, pathname } = useRouter();
  const isCMSPage = asPath.includes('/cmspage');

  const querySection =
  typeof query.section === 'string'
    ? query.section
    : Array.isArray(query.section)
    ? query.section[0]
    : undefined;

const isCalendar =
  isReady && pathname === '/office' && querySection === 'calendar';

  const MAIN_VER = 'v1';
  const CALENDAR_VER  = 'v1';

  const manifestHref = isCalendar
    ? `/site.calendar.${CALENDAR_VER}.webmanifest`
    : `/site.main.${MAIN_VER}.webmanifest`;

  // useEffect(() => {
  //   setReady(true);
  // }, []);
  // `ready` check is necessary for empty query cases where
  // !router.isReady on BE and
  // router.isReady immediately on FE
  // if a route has params (e.g. in search page), the page gets renderd twice. we need to avoid this

  useEffect(() => {
    if (sessionStorage.getItem('redirectAfterLogin')) {
      sessionStorage.removeItem('redirectAfterLogin');
    }
    if (sessionStorage.getItem('justLoggedOut')) {
      sessionStorage.removeItem('justLoggedOut');
    }
  }, []);

  return (
    <>
      <Provider store={store}>
        <Head>
          {/*
          <link
            rel="apple-touch-icon"
            sizes="180x180"
            href="/favicon-180.png"
          />
          <link
            rel="apple-touch-icon"
            sizes="152x152"
            href="/favicon-152.png"
          />
          <link
            rel="apple-touch-icon"
            sizes="120x120"
            href="/favicon-120.png"
          />
          <link rel="apple-touch-icon" sizes="76x76" href="/favicon-76.png" />
          <link
            rel="preload"
            href="/fonts/Inter.var.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
          <meta charSet="UTF-8" />
          <meta name="web_author" content="IQmanager" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="mailru-domain" content="Kdc8pMBetWn81u0d" />

          <link rel="shortcut icon" href="/favicon.ico" />
          <link rel="icon" sizes="16x16 32x32 64x64" href="/favicon.ico" />
          <link
            rel="icon"
            type="image/png"
            sizes="196x196"
            href="/favicon-192.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="160x160"
            href="/favicon-160.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="96x96"
            href="/favicon-96.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="64x64"
            href="/favicon-64.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="32x32"
            href="/favicon-32.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="16x16"
            href="/favicon-16.png"
          />
          <meta name="msapplication-TileColor" content="#FFFFFF" />
          <meta name="msapplication-TileImage" content="/favicon-144.png" />
          <meta name="msapplication-config" content="/browserconfig.xml" /> */}
          <title>IQManager</title>
          {/* Apple Touch Icon */}
          <link
            rel="apple-touch-icon"
            sizes="180x180"
            href="/apple-touch-icon.png"
          />

          {/* Light theme */}
          <link
            rel="icon"
            href="/favicon-light.svg"
            type="image/svg+xml"
            media="(prefers-color-scheme: light)"
          />

          {/* Dark theme */}
          <link
            rel="icon"
            href="/favicon-dark.svg"
            type="image/svg+xml"
            media="(prefers-color-scheme: dark)"
          />

          {/* Fallbacks */}
          <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 64x64" />
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
          <link rel="shortcut icon" href="/favicon.ico" />

          {/* PNG Fallbacks (если вдруг нужны старым браузерам) */}
          <link
            rel="icon"
            type="image/png"
            sizes="16x16"
            href="/favicon-16x16.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="32x32"
            href="/favicon-32x32.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="96x96"
            href="/favicon-96x96.png"
          />

          {/* Web Manifest */}
          <link
            rel="manifest"
            href={manifestHref}
            key="site-manifest"
          />

          {/* Windows Tile */}
          <meta name="msapplication-TileColor" content="#ffffff" />
          <meta name="msapplication-TileImage" content="/favicon-144.png" />

          {/* Mobile Title */}
          <meta name="apple-mobile-web-app-title" content="IQManager" />

          {/* Common Meta */}
          <meta charSet="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="web_author" content="IQmanager" />
        </Head>

        <YMaps
          query={{
            load: 'package.full',
            apikey: process.env.NEXT_PUBLIC_YANDEX_MAP_API_KEY,
          }}
        >
          <ErrorBoundary FallbackComponent={<ErrorFallback />}>
            {isCMSPage ? (
              <AdminLayout>
                <Component {...props.pageProps} />
              </AdminLayout>
            ) : (
              <ClientLayout>
                <Component {...props.pageProps} />
              </ClientLayout>
            )}
          </ErrorBoundary>
        </YMaps>
      </Provider>
    </>
  );
};

export default appWithTranslation(App);

const ErrorFallback = () => {
  const router = useRouter();
  return (
    <ErrorContainer
      title="Что-то пошло не так"
      icon={<EmojiSadIcon />}
      button={
        <button
          onClick={() => {
            router.push('/');
          }}
          className="btn-primary"
        >
          На главную
        </button>
      }
    />
  );
};

class ErrorBoundary extends React.Component<
  { FallbackComponent: JSX.Element; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    console.log(error);
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.log({ error, errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return this.props.FallbackComponent;
    }

    return this.props.children;
  }
}
