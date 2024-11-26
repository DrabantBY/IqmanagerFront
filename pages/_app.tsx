import "../styles/global.css";
import "tailwindcss/tailwind.css";
import { Provider } from "react-redux";
import { appWithTranslation } from "next-i18next";
import type { AppProps } from "next/app";
import { wrapper } from "../store/store";
import React, { FC, useEffect, useState } from "react";
import { useRouter } from "next/router";
import ErrorContainer from "../components/UI/Errors/ErrorContainer";
import { EmojiSadIcon } from "@heroicons/react/outline";
import { PerformerLayout } from "../components/Layout/PerformerLayout";
import { ClientLayout } from "../components/Layout/ClientLayout";
import Head from "next/head";
import "../styles/global.css";
import { CMSLayout } from "../components/Layout/CMSLayout";

const App: FC<AppProps> = ({ Component, ...rest }) => {
  const { store, props } = wrapper.useWrappedStore(rest);
  const router = useRouter();
  const currentUrl = router.asPath;
  const [ready, setReady] = useState(false);
  const [layoutMode, setLayoutMode] = useState<"CLIENT" | "PERFORMER" | "CMS">(
    "CLIENT"
  );

  useEffect(() => {
    setReady(true);
  }, []);
  useEffect(() => {
    console.log(currentUrl);
    if (currentUrl === "/backoffice") {
      setLayoutMode("PERFORMER");
    } else if (currentUrl === "/cmspage") {
      setLayoutMode("CMS");
    } else {
      if (layoutMode !== "CLIENT") {
        setLayoutMode("CLIENT");
      }
    }
  }, [currentUrl, layoutMode]);

  // `ready` check is necessary for empty query cases where
  // !router.isReady on BE and
  // router.isReady immediately on FE
  // if a route has params (e.g. in search page), the page gets renderd twice. we need to avoid this
  if (ready && router.isReady)
    return (
      <>
        <Provider store={store}>
          <Head>
            <meta charSet="UTF-8" />
            <meta name="web_author" content="IQmanager" />
            <meta
              name="viewport"
              content="width=device-width, initial-scale=1"
            />
            <link
              rel="preload"
              href="/fonts/inter-variablefont_slntwght-webfont.woff2"
              as="font"
              type="font/woff2"
              crossOrigin="anonymous"
            />
            <link
              rel="preload"
              href="/fonts/inter-variablefont_slntwght-webfont.woff"
              as="font"
              type="font/woff"
              crossOrigin="anonymous"
            />
            {/* FAVICON */}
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
            <link rel="apple-touch-icon" href="/favicon-57.png" />
            <link
              rel="apple-touch-icon"
              sizes="114x114"
              href="/favicon-114.png"
            />
            <link rel="apple-touch-icon" sizes="72x72" href="/favicon-72.png" />
            <link
              rel="apple-touch-icon"
              sizes="144x144"
              href="/favicon-144.png"
            />
            <link rel="apple-touch-icon" sizes="60x60" href="/favicon-60.png" />
            <link
              rel="apple-touch-icon"
              sizes="120x120"
              href="/favicon-120.png"
            />
            <link rel="apple-touch-icon" sizes="76x76" href="/favicon-76.png" />
            <link
              rel="apple-touch-icon"
              sizes="152x152"
              href="/favicon-152.png"
            />
            <link
              rel="apple-touch-icon"
              sizes="180x180"
              href="/favicon-180.png"
            />
            <meta name="msapplication-TileColor" content="#FFFFFF" />
            <meta name="msapplication-TileImage" content="/favicon-144.png" />
            <meta
              name="msapplication-config"
              content="/browserconfig.xml"
            ></meta>
          </Head>
          {layoutMode === "CLIENT" ? (
            <ClientLayout>
              <ErrorBoundary FallbackComponent={<ErrorFallback />}>
                <Component {...props.pageProps} />
              </ErrorBoundary>
            </ClientLayout>
          ) : layoutMode === "CMS" ? (
            <CMSLayout>
              <ErrorBoundary FallbackComponent={<ErrorFallback />}>
                <Component {...props.pageProps} />
              </ErrorBoundary>
            </CMSLayout>
          ) : (
            <PerformerLayout>
              <ErrorBoundary FallbackComponent={<ErrorFallback />}>
                <Component {...props.pageProps} />
              </ErrorBoundary>
            </PerformerLayout>
          )}
        </Provider>
      </>
    );
  return <></>;
};

export default appWithTranslation(App);

const ErrorFallback = () => {
  const router = useRouter();
  return (
    <ErrorContainer
      title="Что-то пошлоа не так"
      icon={<EmojiSadIcon />}
      button={
        <button
          onClick={() => {
            router.push("/");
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
  {
    FallbackComponent: JSX.Element;
  },
  { hasError: boolean }
> {
  constructor(props) {
    super(props);

    // Define a state variable to track whether is an error or not
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI

    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    // You can use your own error logging service here
    console.log({ error, errorInfo });
  }
  render() {
    // Check if the error is thrown
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        <div>
          <h2>Oops, there is an error!</h2>
          <button
            type="button"
            className="btn-primary"
            onClick={() => this.setState({ hasError: false })}
          >
            Try again?
          </button>
        </div>
      );
    }

    // Return children components in case of no error

    return this.props.children;
  }
}
