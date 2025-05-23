//loc todo
//seo todo

import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Head from 'next/head';
import CmsWrapper from '../components/PAGES/CMS/Wrapper/CmsWrapper';

const Cmspage = () => {
  return (
    <>
      <Head>
        <title>IQManager | CMS</title>
        {/* Web Manifest */}
        <link
            rel="manifest"
            href='/site.webmanifest'
            key="site-manifest"
        />
      </Head>
      <CmsWrapper />
    </>
  );
};

export default Cmspage;

export const getStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale as string, [
        'common',
        'header',
        'footer',
        'sidebar',
        'modals',
      ])),
    },
  };
};
