import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Head from 'next/head';
import { PARTNERS } from 'consts/partners';
import LogosGrid from 'components/UI/LogosGrid/LogosGrid';

const Partners = () => {
  const { t } = useTranslation('partners');
  return (
    <>
      <Head>
        <title>{t('partners-header')} | IQManager</title>
        <meta name="description" content={t('seoDesc')} />
      </Head>
      <div className="animate-fadein my-[40px]">
        <LogosGrid title="Наши партнеры" data={PARTNERS} cardsAmount={12} isLinkActive={true}/>
      </div>
    </>
  );
};

export default Partners;

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale as string, [
      'common',
      'header',
      'footer',
      'sidebar',
      'modals',
      'partners',
    ])),
  },
});

