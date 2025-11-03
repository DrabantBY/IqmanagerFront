import type { GetStaticProps, InferGetStaticPropsType } from 'next';
import type { CommonType } from '@common/types';

import Head from 'next/head';

import { CLIENTS } from '@common/const';

import { PartnerList } from '@common/components';

import styles from './page.module.scss';

type ClientsPageProps = {
  partners: CommonType.PartnerLink[];
};

export const getStaticProps = (() => {
  return {
    props: {
      partners: CLIENTS,
    },
  };
}) satisfies GetStaticProps<ClientsPageProps>;

const PartnersPage = ({
  partners,
}: InferGetStaticPropsType<typeof getStaticProps>) => {
  return (
    <>
      <Head>
        <title>Наши клиенты | IQ Manager</title>
        <meta
          name="description"
          content="Клиенты компании IQmanager по организации праздников под ключ."
        />
      </Head>
      <section>
        <div className="__container">
          <div className={styles.partnersShell}>
            <h1 className={styles.partnersTitle}>Наши клиенты</h1>
            <nav>
              <PartnerList partners={partners} size={12} />
            </nav>
          </div>
        </div>
      </section>
    </>
  );
};

export default PartnersPage;
