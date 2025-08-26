import Markdown from 'markdown-to-jsx';
import fs from 'fs';
import Head from 'next/head';
import PageHeader from '../components/UI/PageHeader';
import { YandexMap } from '../components/YandexMap/YandexMap';

const Contacts = (props: { contactsMarkdown: string | null }) => {
  return (
    <>
      <Head>
        <title>
          Контакты компании IQmanager: адрес офиса в Москве, карта, телефон для
          связи
        </title>
        <meta
          name="description"
          content="Подробная контактная информация компании IQmanager. Адрес офиса в Москве с картой, режим работы. Телефоны служб для клиентов, e-mail, факс."
        />
      </Head>
      <div className="animate-fadein">
        <PageHeader title="Контакты" />
        <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
          <div className="contacts__container">
            {props.contactsMarkdown ? (
              <Markdown
                className="grid sm:grid-cols-1 md:grid-cols-2 gap-y-5 sm:gap-x-0 md:gap-x-5"
                options={{
                  overrides: {
                    YandexMap: {
                      component: YandexMap,
                      props: {
                        mode: 'POINT',
                        origin: '1-я улица Машиностроения, 4к1',
                        defaultCoords: {
                          latitude: 55.71417118613715,
                          longitude: 37.66921307205599,
                        },
                      },
                    },
                    table: {
                      props: {
                        className: 'w-[100%] sm:col-span-2 md:col-span-1',
                      },
                    },
                    td: {
                      props: {
                        className: 'align-top text first:boldText',
                      },
                    },
                    tr: {
                      props: {
                        className: 'group',
                      },
                    },
                    h3: {
                      props: {
                        className: 'boldText col-span-2',
                      },
                    },
                    h4: {
                      props: {
                        className: 'text col-span-2',
                      },
                    },
                    ul: {
                      props: {
                        className: 'list-disc col-span-2',
                      },
                    },
                    li: {
                      props: {
                        className: 'ml-8 text',
                      },
                    },
                    p: {
                      props: {
                        className: 'w-full text-justify text last:mb-0 mb-2',
                      },
                    },
                  },
                }}
              >
                {props.contactsMarkdown}
              </Markdown>
            ) : (
              <p className="text text-red-600 col-span-2">Контент недоступен</p>
            )}
          </div>
        </section>
      </div>
    </>
  );
};

export default Contacts;

export const getStaticProps = async ({ locale = 'ru' }: { locale: string }) => {
  let contactsMarkdown: string | null = null;

  try {
    const filePath = `${process.cwd()}/public/locales/${locale}/markdown/contacts/phone-info-markdown.mdx`;
    contactsMarkdown = fs.readFileSync(filePath, 'utf-8');
  } catch (error) {
    contactsMarkdown = null;
  }

  return {
    props: {
      contactsMarkdown,
    },
  };
};
