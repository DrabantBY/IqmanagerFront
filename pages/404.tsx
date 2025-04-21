//loc ok
//seo ok

import ErrorContainer from '../components/UI/Errors/ErrorContainer';
import { CogIcon } from '@heroicons/react/outline';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Head from 'next/head';
import { useTranslation } from 'next-i18next';
import Button from '../components/UI/Buttons/Button';
import { useRouter } from 'next/router';

const Custom404 = () => {
  const { t } = useTranslation('404');
  const { push } = useRouter();
  return (
    <>
      <Head>
        <title>{t('notFound')}</title>
        <meta name="description" />
      </Head>
      <ErrorContainer
        title={t('notFound')}
        icon={<CogIcon />}
        button={
          <Button
            onClick={() => {
              push('/');
            }}
            type="button"
            style="FANCY"
            title={t('toMainPage')}
          ></Button>
        }
      ></ErrorContainer>
    </>
  );
};

export default Custom404;

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale as string, [
      'common',
      'header',
      'footer',
      'sidebar',
      'modals',
      '404',
    ])),
  },
});
