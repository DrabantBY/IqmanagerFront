import type { GetStaticProps, InferGetStaticPropsType } from 'next';
import type { CommonType } from '@common/types';

import Head from 'next/head';

import { PARTNERS } from '@common/const';

import { PartnerList } from '@common/components';

import styles from './page.module.scss';

type PartnersPageProps = {
  partners: CommonType.PartnerLink[];
};

export const getStaticProps = (() => {
  return {
    props: {
      partners: PARTNERS,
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
              <PartnerList partners={partners} />
            </nav>
          </div>
        </div>
      </section>
    </>
  );
};

export default PartnersPage;
