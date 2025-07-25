import Markdown from 'markdown-to-jsx';
import React from 'react';
import fs from 'fs';
import PageHeader from '../components/UI/PageHeader';
import Head from 'next/head';

const PaymentDescription = (props: { markdown: string }) => {
  return (
    <>
      <Head>
        <title>Описание процесса оплаты – IQmanager</title>
        <meta
          name="description"
          content="Подробное описание процесса оплаты услуг через портал IQmanager. Оплата с помощью банковской карты, действия при аннулировании заказа."
        />
      </Head>
      <div className="animate-fadein">
        <PageHeader title="Процесс оплаты" />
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
      markdown: JSON.stringify(markdown),
    },
  };
};
