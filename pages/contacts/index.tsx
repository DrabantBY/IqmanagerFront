import type { InferGetStaticPropsType, GetStaticProps } from 'next';

import Head from 'next/head';
import Link from 'next/link';
import Script from 'next/script';

import { OurMapLocation } from '@googlemaps/OurMapLocation';

import { ContactLinks } from '@common/components';

import { BUSINESS_JSON_LD } from 'public/scripts/jsonLd';

import styles from './page.module.scss';

type ContactsPageProps = {
  contacts: Array<{ label: string; value: string }>;
};

export const getStaticProps = (() => {
  return {
    props: {
      contacts: [
        {
          label: 'Электронная почта',
          value: 'IQmanager@iqmanager.org',
        },
        { label: 'Адрес', value: 'г. Москва, ул. Тимура Фрунзе, д. 20' },
        { label: 'Веб сайт', value: 'iqmanager.org' },
        {
          label: 'Время работы офиса для подписания договара',
          value:
            'Понедельник - Пятница. Предварительная запись с 10:00 до 18:00',
        },
        { label: 'Выходные дни', value: 'Суббота, Воскресенье' },
      ],
    },
  };
}) satisfies GetStaticProps<ContactsPageProps>;

const ContactsPage = ({
  contacts,
}: InferGetStaticPropsType<typeof getStaticProps>) => {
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
      <Script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: BUSINESS_JSON_LD,
        }}
      />
      <section>
        <div className="__container">
          <h1 className="pageTitle">Наши контакты</h1>
          <div className={styles.contactsBody}>
            <OurMapLocation />
            <div>
              <h2 className={styles.contactsTitle}>Контактная информация</h2>
              <ul className={styles.contactsList}>
                <li>
                  Телефон:
                  <Link className="roistat-phone" href="tel:+78007758566">
                    +7 (800) 775-85-66
                  </Link>
                  <Link
                    className={styles.contactsPhone}
                    href="tel:+79661322677"
                  >
                    +7 (966) 132-26-77
                  </Link>
                </li>
                {contacts.map(({ label, value }) => (
                  <li key={label}>
                    {label}: <span>{value}</span>
                  </li>
                ))}
              </ul>
              <ContactLinks />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactsPage;
