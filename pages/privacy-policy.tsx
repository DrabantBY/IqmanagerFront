import Markdown from 'markdown-to-jsx';
import fs from 'fs';
import PageHeader from '../components/UI/PageHeader';
import Head from 'next/head';

const PrivacyPolicy = (props: { markdown: string }) => {
  return (
    <>
      <Head>
        <title>Политика конфиденциальности | IQManager</title>
        <meta
          name="description"
          content="Политика конфиденциальности IQmanager. Актуальная информация для клиентов."
        />
      </Head>
      <div className="animate-fadein">
        <PageHeader title="Политика конфиденциальности"></PageHeader>
        <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
          <div className="privacy-policy__container">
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
                      className: 'text-sky-500 text-sm hover:text-sky-700',
                    },
                  },
                  ul: {
                    props: {
                      className: 'list-disc smallText mb-3',
                    },
                  },
                  li: {
                    props: {
                      className: 'ml-8 smallText text-justify',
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

export default PrivacyPolicy;

export const getStaticProps = async ({ locale = 'ru' }: { locale: string }) => {
  let markdown;
  try {
    markdown = fs.readFileSync(
      `${process.cwd()}/public/locales/${locale}/markdown/privacy-policy/privacy-policy.mdx`,
      'utf-8',
    );
  } catch (error) {
    markdown = '';
  }

  return {
    props: {
      markdown: JSON.stringify(markdown),
    },
  };
};
