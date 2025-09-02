import { JSX } from 'react';
import * as Yup from 'yup';

export enum PerformerDataFormsEnum {
  GENERAL_DATA = 'GENERAL_DATA', // done
  LEGAL_STATUS = 'LEGAL_STATUS', // done
  PASSPORT_DATA = 'PASSPORT_DATA', // done
  REGISTRATION_INN = 'REGISTRATION_INN', // done
  PASSPORT_PHOTOS = 'PASSPORT_PHOTOS', // done
  SIGNATURE = 'SIGNATURE', // done
  INDIVIDUAL_ENTR_FORM = 'INDIVIDUAL_ENTR_FORM', //done
  LEGAL_ENTITY_FORM = 'LEGAL_ENTITY_FORM', //done
  ORGANIZATION_DIRECTOR_PASSPORT_FORM = 'ORGANIZATION_DIRECTOR_PASSPORT_FORM',
  FAVOR_FORMAT = 'FAVOR_FORMAT',
}
export enum LegalStatusEnum {
  SELF_EMPLOYED = 'SELF_EMPLOYED', //самозанятый
  NATURAL_PERSON = 'NATURAL_PERSON', // физлицо
  LEGAL_PERSON = 'LEGAL_PERSON', //юрлицо
  INDIVIDUAL_ENTREPRENEUR = 'INDIVIDUAL_ENTREPRENEUR', // ИП
}

export type FormStepType =
  | {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      step: any;
      header: string;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      validationSchema: Yup.AnySchema<any, any, any>;
      component: JSX.Element;
    }
  | {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      step: any;
      header: string;
      component: JSX.Element;
      validationSchema?: undefined;
    };
