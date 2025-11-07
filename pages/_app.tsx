import type { AppProps } from 'next/app';
import type { ReactNode, JSX } from 'react';

import dynamic from 'next/dynamic';
import Head from 'next/head';

import { useRouter } from 'next/router';
import { useEffect, Component } from 'react';
import { Provider } from 'react-redux';

const DynamicModal = dynamic(() => import('../components/Modal/Modal'));

import { ScreenSizeProvider, LoadingStateProvider } from '@common/providers';
import { Alert, Dialog } from '@layout/components';
import { Loader } from '@common/ui';
import { loadUserThunk } from '@common/redux';

import EmojiSadIcon from 'public/assets/svg/emoji-sad.svg';

import { wrapper } from 'store/store';

import ErrorContainer from 'components/UI/Errors/ErrorContainer';
import CookieBanner from 'components/CookieBanner/CookieBanner';

import { ClientLayout } from 'components/Layout/ClientLayout';
import { AdminLayout } from 'components/Layout/AdminLayout';

import 'styles/global.css';
import 'tailwindcss/tailwind.css';

const App = ({ Component, ...rest }: AppProps) => {
  const { store, props } = wrapper.useWrappedStore(rest);
  const { asPath } = useRouter();
  const isCMSPage = asPath.includes('/cmspage');

  useEffect(() => {
    store.dispatch(loadUserThunk());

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
        <ScreenSizeProvider>
          <LoadingStateProvider>
            <Head>
              <meta charSet="UTF-8" />
              <meta name="web_author" content="IQmanager" />
              <meta name="mobile-web-app-capable" content="yes" />
              <meta name="msapplication-TileColor" content="#FFFFFF" />
              <meta name="msapplication-TileImage" content="/favicon-144.png" />
              <meta
                name="viewport"
                content="width=device-width, initial-scale=1"
              />

              <link
                rel="apple-touch-icon"
                href="/web-app-manifest-192x192.png"
              />
              <link
                rel="icon"
                href="/favicon-new.ico?v=2"
                type="image/x-icon"
              />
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
              <link
                rel="icon"
                type="image/png"
                sizes="192x192"
                href="/web-app-manifest-192x192.png"
              />
              <link
                rel="icon"
                type="image/png"
                sizes="512x512"
                href="/web-app-manifest-512x512.png"
              />
              <link
                rel="shortcut icon"
                href="/favicon-new.ico?v=2"
                type="image/x-icon"
              />
            </Head>

            <ErrorBoundary FallbackComponent={<ErrorFallback />}>
              <Dialog />
              <Alert />
              <Loader />
              <DynamicModal />

              {isCMSPage ? (
                <AdminLayout>
                  <Component {...props.pageProps} />
                  <CookieBanner />
                </AdminLayout>
              ) : (
                <ClientLayout>
                  <Component {...props.pageProps} />
                  <CookieBanner />
                </ClientLayout>
              )}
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
