//seo ok
//loc ok

import Markdown from 'markdown-to-jsx';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import React from 'react';
import fs from 'fs';
import PageHeader from '../components/UI/PageHeader';
import Head from 'next/head';

const PaymentDescription = (props: { markdown: string }) => {
  const { t } = useTranslation('payment-description');

  return (
    <>
      <Head>
        <title>{t('seoTitle')}</title>
        <meta name="description" content={t('seoDesc')} />
        {/* Web Manifest */}
        <link
            rel="manifest"
            href='/site.webmanifest'
            key="site-manifest"
        />
      </Head>
      <div className="animate-fadein">
        <PageHeader title={t('payment-description-header')}></PageHeader>
        <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
          <div className="payment-description__container">
            <Markdown
              options={{
                overrides: {
                  h2: {
                    props: {
                      className: 'boldText my-3',
                    },
                  },
                  p: {
                    props: {
                      className: 'smallText my-2 last:mb-0 text-justify',
                    },
                  },
                  a: {
                    props: {
                      className: 'text-sky-500 hover:text-sky-700',
                    },
                  },
                  ul: {
                    props: {
                      className: 'list-disc mb-3 smallText',
                    },
                  },
                  li: {
                    props: {
                      className: 'ml-8 text-justify smallText',
                    },
                  },
                },
              }}
            >
              {JSON.parse(props.markdown)}
            </Markdown>
          </div>
        </section>
      </div>
    </>
  );
};

export default PaymentDescription;

export const getStaticProps = async ({ locale }: { locale: string }) => {
  let markdown;
  try {
    markdown = fs.readFileSync(
      `${process.cwd()}/public/locales/${locale}/markdown/payment-description/payment-description.mdx`,
      'utf-8',
    );
  } catch (error) {
    markdown = '';
  }

  return {
    props: {
      ...(await serverSideTranslations(locale, [
        'common',
        'header',
        'footer',
        'sidebar',
        'modals',
        'payment-description',
      ])),
      markdown: JSON.stringify(markdown),
    },
  };
};
