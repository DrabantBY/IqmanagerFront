import Head from 'next/head';

import { PublicOffer } from '@contracts/components';

export const getStaticProps = () => ({ props: {} });

const ContractPage = () => {
  return (
    <>
      <Head>
        <title>Агентский договор с заказчиком | IQ Manager</title>
        <meta
          name="description"
          content="Договор с заказчиком компании IQmanager. Подробные условия с приложениями для заказчиков."
        />
      </Head>

      <h1 className="pageTitle">Наши договоры</h1>

      <PublicOffer />
    </>
  );
};
export default ContractPage;
