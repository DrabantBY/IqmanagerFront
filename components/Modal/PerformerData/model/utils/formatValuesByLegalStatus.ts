/* eslint-disable @typescript-eslint/no-unused-vars */
import { FormikValues } from 'formik';
import {
  individualKeys,
  IPKeys,
  legalEntityKeys,
  selfEmployedKeys,
} from '../const/keys';
import { LegalStatusEnum } from '../types/performerDataTypes';

export const formatValuesByLegalStatus = (
  formValues: FormikValues,
  legalStatus: LegalStatusEnum,
) => {
  switch (legalStatus) {
    case LegalStatusEnum.SELF_EMPLOYED: {
      const formatedValuesSelfEmployed = Object.fromEntries(
        Object.entries(formValues).filter(([key, value]) =>
          selfEmployedKeys.includes(key),
        ),
      );
      return formatedValuesSelfEmployed;
    }

    case LegalStatusEnum.INDIVIDUAL_ENTREPRENEUR: {
      const formatedValuesIP = Object.fromEntries(
        Object.entries(formValues).filter(([key, value]) =>
          IPKeys.includes(key),
        ),
      );
      return formatedValuesIP;
    }

    case LegalStatusEnum.NATURAL_PERSON: {
      const formatedValuesNaturalPerson = Object.fromEntries(
        Object.entries(formValues).filter(([key, value]) =>
          individualKeys.includes(key),
        ),
      );
      return formatedValuesNaturalPerson;
    }

    case LegalStatusEnum.LEGAL_PERSON: {
      const formatedValuesLegalEntity = Object.fromEntries(
        Object.entries(formValues).filter(([key, value]) =>
          legalEntityKeys.includes(key),
        ),
      );
      return formatedValuesLegalEntity;
    }
    default:
      return formValues;
  }
};
