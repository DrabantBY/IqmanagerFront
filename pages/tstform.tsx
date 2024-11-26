// тестовая страница

import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import React from 'react';

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale as string, [
      'common',
      'header',
      'footer',
      'sidebar',
      'modals',
    ])),
  },
});
const Form = () => {

  return (
    <div>
      <button
        // onClick={() => dispatch(toggleModalOn('PERFORMER_DATA'))}
        className="btn-primary"
      >
        open form
      </button>
    </div>
  );
};

export default Form;
