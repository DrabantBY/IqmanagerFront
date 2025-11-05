import Head from 'next/head';

import { ApplicationFormik } from '@application/components';

export const getStaticProps = () => ({ props: {} });

const ApplicationPage = () => {
  return (
    <>
      <Head>
        <title>Заявка | IQ Manager</title>
        <meta name="description" content="форма для оформления заявки" />
      </Head>
      <section>
        <div className="__container">
          <h1 className="pageTitle">Ваша заявка</h1>
          <ApplicationFormik />
        </div>
      </section>
    </>
  );
};

export default ApplicationPage;
