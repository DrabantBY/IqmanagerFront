import { useTranslation } from 'next-i18next';
import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleModalOn } from '../../../../store/Modal/modalSlice';

const ContactUsBtn = () => {
  const dispatch = useDispatch();
  const handleRequest = () => {
    dispatch(toggleModalOn('REQUEST'));
  };
  const { t } = useTranslation('common');
  return (
    <button
      onClick={handleRequest}
      className="px-7 py-4 text-sm relative bg-black hover:shadow-lg  text-white hover:bg-yellow-500 hover:text-black transition-all rounded-xl font-bold"
    >
      {t('contact-us')}
    </button>
  );
};

export default ContactUsBtn;
