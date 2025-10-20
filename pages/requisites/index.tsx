import type { GetStaticProps, InferGetStaticPropsType } from 'next';

import Head from 'next/head';

import styles from './page.module.scss';

type RequisitesPageProps = {
  requisites: Array<{ label: string; value: string }>;
};

export const getStaticProps = (() => {
  return {
    props: {
      requisites: [
        {
          label: 'Наименование (полное):',
          value: 'ОБЩЕСТВО С ОГРАНИЧЕННОЙ ОТВЕТСТВЕННОСТЬЮ "АЙ КЬЮ МЕНЕДЖЕР"',
        },
        {
          label: 'Юридический адрес:',
          value:
            '142301, Московская обл., м. о. Чехов, г. Чехов, ул. Монтажная, д. 3',
        },
        {
          label: 'Почтовый адрес:',
          value:
            '142301, Московская обл., м. о. Чехов, г. Чехов, ул. Монтажная, д. 3',
        },
        { label: 'Email:', value: 'IQmanager@iqmanager.org' },
        { label: 'Телефон:', value: '8 800 775 85 66' },
        {
          label: 'Генеральный директор:',
          value: 'Маланичев Роман Александрович',
        },
        { label: 'ОГРН:', value: '1255000046872' },
        { label: 'ИНН:', value: '5043090417' },
        { label: 'КПП:', value: '504301001' },
        { label: 'Расчетный счет:', value: '40702810840720001559' },
        { label: 'Наименование банка:', value: 'ПАО Сбербанк' },
        { label: 'БИК:', value: '044525225' },
        { label: 'Корреспондентский счет:', value: '30101 810 4 0000 0000225' },
      ],
    },
  };
}) satisfies GetStaticProps<RequisitesPageProps>;

const RequisitesPage = ({
  requisites,
}: InferGetStaticPropsType<typeof getStaticProps>) => {
  return (
    <>
      <Head>
        <title>Реквизиты | IQ Manager</title>
        <meta
          name="description"
          content="Портал для организации и проведения праздников и мероприятий IQMANAGER.ORG - г. Москва, 1-я улица Машиностроения, 4 корпус 1 (вход со стороны улицы). Тел.: 8-495-783-48-50"
        />
      </Head>
      <div className="__container">
        <h2 className={styles.requisiteTitle}>Реквизиты компании</h2>
        <ul className={styles.requisiteList}>
          {requisites.map(({ label, value }, i) => (
            <li className={styles.requisiteItem} key={i}>
              <span className={styles.requisiteSubtitle}>{label}</span>
              {value}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default RequisitesPage;
