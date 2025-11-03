import type { GetStaticProps, InferGetStaticPropsType } from 'next';

import Head from 'next/head';
import Link from 'next/link';

import { Picture } from '@common/ui';

import styles from './page.module.scss';

type PartnersPageProps = {
  partners: Array<{ href: string; alt: string; src: string }>;
};

export const getStaticProps = (() => {
  return {
    props: {
      partners: [
        {
          href: 'https://xn--1-btb1c.xn--p1ai',
          alt: 'Единая Служба Банкротства',
          src: '/assets/logos/esb.png',
        },
        {
          href: 'https://vostizm.ru',
          alt: 'Восточное Измайлово в городе Москве',
          src: '/assets/logos/eastizm.png',
        },
        {
          href: 'https://hk-kapitan.com',
          alt: 'Хоккейный Клуб Капитан',
          src: '/assets/logos/captain.png',
        },
      ],
    },
  };
}) satisfies GetStaticProps<PartnersPageProps>;

const PartnersPage = ({
  partners,
}: InferGetStaticPropsType<typeof getStaticProps>) => {
  return (
    <>
      <Head>
        <title>Наши партнёры | IQ Manager</title>
        <meta
          name="description"
          content="Организация праздников и мероприятий в Москве с регионах. Вы можете сами собрать и организовать мероприятие. Мы предоставляем постоянно обновляющуюся базу артистов и услуг, а также возможность бесплатно разместить свое объявление"
        />
      </Head>
      <section>
        <div className="__container">
          <div className={styles.partnersShell}>
            <h1 className={styles.partnersTitle}>Наши партнеры</h1>
            <nav>
              <ul className={styles.partnersList}>
                {partners.map((partner) => (
                  <li key={partner.alt}>
                    <Link
                      className={styles.partnersLink}
                      href={partner.href}
                      target="_blank"
                    >
                      <Picture
                        classFigure={styles.partnersFigure}
                        classImage={styles.partnersImage}
                        src={partner.src}
                        alt={partner.alt}
                        sizes="250px"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>
    </>
  );
};

export default PartnersPage;
