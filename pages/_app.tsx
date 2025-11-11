import type { AppProps } from 'next/app';

import Head from 'next/head';
import dynamic from 'next/dynamic';
import Script from 'next/script';
import { useRouter } from 'next/router';
import { Inter_Tight } from 'next/font/google';

import { Component, ReactNode, JSX, useEffect } from 'react';
import { Provider } from 'react-redux';

import { loadMenuThunk, loadUserThunk } from '@common/redux';
import { ScreenSizeProvider, LoadingStateProvider } from '@common/providers';
import { Loader } from '@common/ui';

import { Alert, Dialog, Footer, Header } from '@layout/components';

import { ORGANISATION_JSON_LD } from 'public/scripts/jsonLd';
import EmojiSadIcon from 'public/assets/svg/emoji-sad.svg';

import ErrorContainer from 'components/UI/Errors/ErrorContainer';
import CookieBanner from 'components/CookieBanner/CookieBanner';

import { wrapper } from 'store/store';

import 'styles/global.css';
import 'tailwindcss/tailwind.css';

const DynamicModal = dynamic(() => import('../components/Modal/Modal'));

const font = Inter_Tight({
  weight: ['400', '500', '600', '700'],
  subsets: ['cyrillic', 'latin'],
});

const App = ({ Component, ...rest }: AppProps) => {
  const { store, props } = wrapper.useWrappedStore(rest);
  const { asPath } = useRouter();
  const isCMSPage = asPath.includes('/cmspage');

  useEffect(() => {
    store.dispatch(loadUserThunk());
    store.dispatch(loadMenuThunk());
  }, []);

  return (
    <>
      <Head>
        <title>IQ Manager</title>
        <meta name="description" content="Маркетплейс мероприятий номер 1" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <style jsx global>{`
        html {
          font-family: ${font.style.fontFamily};
        }
      `}</style>
      <Script src="/scripts/marquiz.js" />
      <Script src="/scripts/mailru.js" />
      <Script src="/scripts/yandex.js" />
      <Script src="/scripts/roistat.js" />
      <Script src="/scripts/utm.js" />
      <Script src="/scripts/widjet.js" />
      <Script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: ORGANISATION_JSON_LD,
        }}
      />

      <Provider store={store}>
        <ScreenSizeProvider>
          <LoadingStateProvider>
            <ErrorBoundary FallbackComponent={<ErrorFallback />}>
              <Dialog />
              <Alert />
              <Loader />
              <DynamicModal />

              {isCMSPage ? (
                <>
                  <Component {...props.pageProps} />
                </>
              ) : (
                <>
                  <Header />
                  <main>
                    <Component {...props.pageProps} />
                  </main>
                  <Footer />
                </>
              )}

              <CookieBanner />
            </ErrorBoundary>
          </LoadingStateProvider>
        </ScreenSizeProvider>
      </Provider>
    </>
  );
};

export default App;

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

class ErrorBoundary extends Component<
  { FallbackComponent: JSX.Element; children: ReactNode },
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
