import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Head from 'next/head';
import LogosGrid from 'components/UI/LogosGrid/LogosGrid';
import { CLIENTS } from 'consts/clients';

const Clients = () => {
  const { t } = useTranslation('clients');

  return (
    <>
      <Head>
        <title>{t('clients-header')} | IQManager</title>
        <meta name="description" content={t('seoDesc')} />
      </Head>

      <div className="animate-fadein my-[40px]">
        <LogosGrid title="Наши клиенты" data={CLIENTS} />
      </div>
    </>
  );
};

export default Clients;

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale as string, [
      'common',
      'header',
      'footer',
      'sidebar',
      'modals',
      'clients',
    ])),
  },
});
