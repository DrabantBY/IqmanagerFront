import Markdown from 'markdown-to-jsx';
import fs from 'fs';
import PageHeader from '../components/UI/PageHeader';
import Head from 'next/head';

export const getStaticProps = async ({ locale = 'ru' }: { locale: string }) => {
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
      markdown: JSON.stringify(markdown),
    },
  };
};

const Requisites = (props: { markdown: string }) => {
  return (
    <>
      <Head>
        <title>
          Реквизиты IQManager – все для праздников и мероприятий в одном сайте
        </title>
        <meta
          name="description"
          content="Портал для организации и проведения праздников и мероприятий IQMANAGER.ORG - г. Москва, 1-я улица Машиностроения, 4 корпус 1 (вход со стороны улицы). Тел.: 8-495-783-48-50"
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
