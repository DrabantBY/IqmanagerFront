import Head from 'next/head';

import styles from './page.module.scss';

const requisites = [
  {
    title: 'Наименование (полное):',
    text: 'ОБЩЕСТВО С ОГРАНИЧЕННОЙ ОТВЕТСТВЕННОСТЬЮ "АЙ КЬЮ МЕНЕДЖЕР"',
  },
  {
    title: 'Юридический адрес:',
    text: '142301, Московская обл., м. о. Чехов, г. Чехов, ул. Монтажная, д. 3',
  },
  {
    title: 'Почтовый адрес:',
    text: '142301, Московская обл., м. о. Чехов, г. Чехов, ул. Монтажная, д. 3',
  },
  { title: 'Email:', text: '01iqmanager@gmail.com' },
  { title: 'Телефон:', text: '8-495-783-48-50' },
  { title: 'Генеральный директор:', text: 'Маланичев Роман Александрович' },
  { title: 'ОГРН:', text: '1255000046872' },
  { title: 'ИНН:', text: '5043090417' },
  { title: 'КПП:', text: '504301001' },
  { title: 'Расчетный счет:', text: '40702810840720001559' },
  { title: 'Наименование банка:', text: 'ПАО Сбербанк' },
  { title: 'БИК:', text: '044525225' },
  { title: 'Корреспондентский счет:', text: '30101 810 4 0000 0000225' },
];

const Requisites = () => {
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
      <div className={`${styles.requisiteShell} __container`}>
        <h2 className={styles.requisiteTitle}>Реквизиты компании</h2>
        <ul className={styles.requisiteList}>
          {requisites.map(({ title, text }, i) => (
            <li className={styles.requisiteItem} key={i}>
              <span className={styles.requisiteSubtitle}>{title}</span>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Requisites;
