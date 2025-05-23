//loc ok
//seo ok

import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import Markdown from 'markdown-to-jsx';
import fs from 'fs';
import PageHeader from '../components/UI/PageHeader';
import Head from 'next/head';

export const getStaticProps = async ({ locale }: { locale: string }) => {
  let markdown;
  try {
    markdown = fs.readFileSync(
      `${process.cwd()}/public/locales/${locale}/markdown/requisites/requisites.mdx`,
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
        'requisites',
      ])),
      markdown: JSON.stringify(markdown),
    },
  };
};

const Requisites = (props: { markdown: string }) => {
  const { t } = useTranslation('requisites');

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
        <PageHeader title="Реквизиты компании"></PageHeader>
        <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
          <div className="requisites__container">
            <Markdown
              options={{
                overrides: {
                  table: {
                    props: {
                      className: 'mx-auto',
                    },
                  },
                  td: {
                    props: {
                      className:
                        'flex items-center md:items-start py-2 md:py-3 md:w-1/2 px-2 h-full min-h-[32px] first:boldText',
                    },
                  },
                  tr: {
                    props: {
                      className:
                        'flex flex-col py-1 md:py-0 h-full md:flex-row text',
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

export default Requisites;
