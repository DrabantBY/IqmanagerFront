// тестовая страница

import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import React from 'react';



export const getStaticProps = async ({ locale }: { locale: string }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale, [
        'common',
        'header',
        'footer',
        'sidebar',
        'modals',
        'requisites',
      ])),
    },
  };
};

const TstNewOrderModal = () => {

  return (
    <div>
      <button
        // onClick={() => {
        //   dispatch(toggleModalOn('PERFORMER_DATA'));
        // }}
      >
        open
      </button>
    </div>
  );
};

export default TstNewOrderModal;
