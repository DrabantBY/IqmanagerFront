import { ReactNode } from 'react';
import LoginFormGeneral from '../../../../Modal/Auth/LoginForm/LoginFormGeneral';
import ProceedPerformerRegistrationForm from '../../../../Modal/Auth/ProceedRegistrationForm/ProceedPerformerRegistrationForm';
import ProceedRegistrationForm from '../../../../Modal/Auth/ProceedRegistrationForm/ProceedRegistrationForm';
import RegistrationFormGeneral from '../../../../Modal/Auth/RegistrationForm/RegistrationFormGeneral';
import PerformerResetPassword from '../../../../Modal/Auth/ResetPassword/PerformerResetPassword/PerformerResetPassword';
import ResetPassword from '../../../../Modal/Auth/ResetPassword/ResetPassword';
import Request from '../../../../Modal/RequestModal/RequestModal';

type getDrawerChildren = (children: AvatarDrawerChildrenType) => ReactNode;

export type AvatarDrawerChildrenType =
  | 'REGISTER_PERSONAL_DATA'
  | 'LOGIN'
  | 'REGISTER'
  | 'PERFORMER_REGISTER_PERSONAL_DATA'
  | 'REQUEST'
  | 'PERFORMER_RESET_PASSWORD'
  | 'RESET_PASSWORD'
  | null;

  export const getDrawerChildren = (children: AvatarDrawerChildrenType): ReactNode => {
    if (children === null) {
      return null;
    }
  
    switch (children) {
      case 'REGISTER_PERSONAL_DATA':
        return <ProceedRegistrationForm />;
      case 'LOGIN':
        return <LoginFormGeneral />;
      case 'REGISTER':
        return <RegistrationFormGeneral />;
      case 'PERFORMER_REGISTER_PERSONAL_DATA':
        return <ProceedPerformerRegistrationForm />;
      case 'REQUEST':
        return <Request />;
      case 'RESET_PASSWORD':
        return <ResetPassword />;
      case 'PERFORMER_RESET_PASSWORD':
        return <PerformerResetPassword />;
    }
  };
  
