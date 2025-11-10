import Head from 'next/head';
import { CmsWrapper } from '../components/PAGES/CMS/Wrapper/CmsWrapper';

const Cmspage = () => {
  return (
    <>
      <Head>
        <title>Модерация | IQ Manager</title>
        <meta
          name="description"
          content="страница управления данными сайта iqmanager.org"
        />
      </Head>
      <CmsWrapper />
    </>
  );
};

export default Cmspage;
