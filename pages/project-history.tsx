//loc ok
//seo ok

import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Markdown from 'markdown-to-jsx';
import AspectImage from '../components/UI/Images/AspectImage';
import fs from 'fs';
import PageHeader from '../components/UI/PageHeader';
import Head from 'next/head';
import clsx from 'clsx';

export const getStaticProps = async ({ locale }: { locale: string }) => {
  let markdown;
  try {
    markdown = fs.readFileSync(
      `${process.cwd()}/public/locales/${locale}/markdown/project-history/project-history.mdx`,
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
        'project-history',
      ])),
      markdown: JSON.stringify(markdown),
    },
  };
};

const AboutUs = (props: { markdown: string }) => {
  const { t } = useTranslation('project-history');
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
        <PageHeader title={t('project-history-header')}></PageHeader>
        <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
          <div className="history__container">
            <div className="flex items-center justify-center">
              <div className="max-w-3xl h-full w-full">
                <AspectImage heightAspect={9} widthAspect={16}>
                  <iframe
                    className={clsx(
                      'w-full h-full bg-slate-100  overflow-hidden rounded-iqXL',
                    )}
                    src="https://www.youtube.com/embed/cfiZyG8SNEI"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </AspectImage>
              </div>
            </div>
            <Markdown
              className="text-justify w-full mt-10"
              options={{
                overrides: {
                  h2: {
                    props: {
                      className: 'subtitle textGradient mb-3 last:mb-0',
                    },
                  },
                  p: {
                    props: {
                      className: 'mb-3 last:mb-0 text-justify text',
                    },
                  },
                  ul: {
                    props: {
                      className: 'list-disc mb-3',
                    },
                  },
                  li: {
                    props: {
                      className: 'ml-6 text-justify',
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

export default AboutUs;
