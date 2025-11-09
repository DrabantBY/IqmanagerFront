import { ReactNode } from 'react';
import ProceedPerformerRegistrationForm from '../../../../Modal/Auth/ProceedRegistrationForm/ProceedPerformerRegistrationForm';
import ProceedRegistrationForm from '../../../../Modal/Auth/ProceedRegistrationForm/ProceedRegistrationForm';

export type AvatarDrawerChildrenType =
  | string
  | 'REGISTER_PERSONAL_DATA'
  | 'REGISTER'
  | 'PERFORMER_REGISTER_PERSONAL_DATA'
  | 'PERFORMER_RESET_PASSWORD'
  | 'RESET_PASSWORD'
  | null;

export const getDrawerChildren = (
  children: AvatarDrawerChildrenType,
): ReactNode => {
  if (children === null) {
    return null;
  }

  switch (children) {
    case 'REGISTER_PERSONAL_DATA':
      return <ProceedRegistrationForm />;

    case 'PERFORMER_REGISTER_PERSONAL_DATA':
      return <ProceedPerformerRegistrationForm />;
  }
};
