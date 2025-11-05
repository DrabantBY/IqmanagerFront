import Head from 'next/head';

import { PrivacyPolicy } from '@contracts/components';

export const getStaticProps = () => ({ props: {} });

const PolicyPage = () => {
  return (
    <>
      <Head>
        <title>Политика конфиденциальности | IQ Manager</title>
        <meta
          name="description"
          content="Политика конфиденциальности IQmanager. Актуальная информация для клиентов."
        />
      </Head>
      <h1 className="pageTitle">Политика конфиденциальности</h1>
      <PrivacyPolicy />
    </>
  );
};
export default PolicyPage;
