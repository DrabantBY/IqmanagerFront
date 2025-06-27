import AdminBasketPageContainer from 'components/PAGES/AdminBasket/AdminBasketPageContainer';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Head from 'next/head';

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale as string, [
      'common',
      'header',
      'footer',
      'sidebar',
      'modals',
      'basket',
    ])),
  },
});
const AdminBasket = () => {
  const { t } = useTranslation('basket');
  return (
    <>
      <Head>
        <title>{t('header')} | IQManager</title>
        <meta
          name="description"
          content={
            'Organization of holidays and events in Moscow and the region. You can collect and book the event yourself. We provide constantly updated database of artists and api, the opportunity to place an ad for the service for free.'
          }
        />
       
      </Head>
      <AdminBasketPageContainer />
    </>
  );
};

export default AdminBasket;
