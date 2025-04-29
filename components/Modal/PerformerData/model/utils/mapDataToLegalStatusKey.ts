import { FormikValues } from 'formik';
import {
  IP_DATA_FORM_KEY,
  LEGAL_ENTITY_DATA_FORM_KEY,
  NATURAL_PERSON_DATA_FORM_KEY,
  SELF_EMPLOYED_DATA_FORM_KEY,
} from '../const/keys';
import { LegalStatusEnum } from '../types/performerDataTypes';
import { formatValuesByLegalStatus } from './formatValuesByLegalStatus';

export const mapFormDataToLegalStatusKey = (
  legalStatus: LegalStatusEnum,
  formData: FormData,
  values: FormikValues,
) => {
  switch (legalStatus) {
    case LegalStatusEnum.SELF_EMPLOYED: {
      const newValues1 = formatValuesByLegalStatus(values, legalStatus);
      const selfJson = {
        ...newValues1,
      };

      const blobSelf = new Blob([JSON.stringify(selfJson)], {
        type: 'application/json',
      });
      formData.append(SELF_EMPLOYED_DATA_FORM_KEY, blobSelf);
      return formData;
    }

    case LegalStatusEnum.INDIVIDUAL_ENTREPRENEUR: {
      const newValues2 = formatValuesByLegalStatus(values, legalStatus);
      const IPJson = {
        ...newValues2,
      };

      const blobIP = new Blob([JSON.stringify(IPJson)], {
        type: 'application/json',
      });
      formData.append(IP_DATA_FORM_KEY, blobIP);
      return formData;
    }

    case LegalStatusEnum.NATURAL_PERSON: {
      const newValues3 = formatValuesByLegalStatus(values, legalStatus);
      const naturalJson = {
        ...newValues3,
      };

      const blobNatural = new Blob([JSON.stringify(naturalJson)], {
        type: 'application/json',
      });
      formData.append(NATURAL_PERSON_DATA_FORM_KEY, blobNatural);
      return formData;
    }
    case LegalStatusEnum.LEGAL_PERSON: {
      const newValues4 = formatValuesByLegalStatus(values, legalStatus);
      const legalJson = {
        ...newValues4,
      };

      const blobLegal = new Blob([JSON.stringify(legalJson)], {
        type: 'application/json',
      });
      formData.append(LEGAL_ENTITY_DATA_FORM_KEY, blobLegal);
      return formData;
    }
  }
};
