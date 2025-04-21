import React from 'react';
import PerformerResetPassword from '../../../../Modal/Auth/ResetPassword/PerformerResetPassword/PerformerResetPassword';

const AuthSection = () => {
  return (
    <div className="animate-fadein flex flex-col items-center bg-white md:w-1/2 sm:w-full mx-auto py-4 md:px-0 sm:px-2 rounded-iqXS">
      <h3 className="mb-6 mt-6 boldText">Изменить пароль</h3>
      <PerformerResetPassword
        showHeader={false}
        showFooter={false}
        showCloseIcon={false}
      />
    </div>
  );
};

export default AuthSection;
