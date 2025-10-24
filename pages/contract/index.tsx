import Head from 'next/head';

import { PublicOffer } from '@contracts/components';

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

      <PublicOffer />
    </>
  );
};
export default ContractPage;
