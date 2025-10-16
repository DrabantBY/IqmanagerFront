import Head from 'next/head';

import { OurMapLocation } from '@googlemaps/OurMapLocation';

import { ContactLinks } from '@common/components';

import styles from './page.module.scss';

const CONTACTS = [
  { label: 'Телефон', value: '8 (800) 775 85 66' },
  {
    label: 'Электронная почта',
    value: 'IQmanager@iqmanager.org',
  },
  { label: 'Адрес', value: 'г. Москва, ул. Тимура Фрунзе, д. 20' },
  { label: 'Веб сайт', value: 'iqmanager.org' },
  {
    label: 'Время работы офиса для подписания договара',
    value: 'Понедельник - Пятница. Предварительная запись с 10:00 до 18:00',
  },
  { label: 'Выходные дни', value: 'Суббота, Воскресенье' },
];

const ContactsPage = () => (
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

    <section>
      <div className="__container">
        <div className={styles.contactsBody}>
          <OurMapLocation />
          <div>
            <h2 className={styles.contactsTitle}>Контактная информация</h2>
            <ul className={styles.contactsList}>
              {CONTACTS.map(({ label, value }) => (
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

export default ContactsPage;
