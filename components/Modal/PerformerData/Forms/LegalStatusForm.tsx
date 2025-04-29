import CustomFormikRadio from '../../Formik/Fields/CustomFormikRadio';
import * as Yup from 'yup';
import {
  FormStepType,
  LegalStatusEnum,
  PerformerDataFormsEnum,
} from '../model/types/performerDataTypes';

const LegalStatusForm = ({
  setLegalStatus,
  legalStatus,
}: {
  setLegalStatus: React.Dispatch<React.SetStateAction<LegalStatusEnum>>;
  legalStatus: LegalStatusEnum;
}) => {
  const handleSelectLegalStatus = (s: LegalStatusEnum) => {
    setLegalStatus(s);
  };

  const legalStatusOptions: {
    [key in LegalStatusEnum]: string;
  } = {
    SELF_EMPLOYED: 'Самозанятый', //самозанятый
    NATURAL_PERSON: 'Физическое лицо', // физлицо
    LEGAL_PERSON: 'Юридическое лицо', //юрлицо
    INDIVIDUAL_ENTREPRENEUR: 'Индивидуальный предприниматель', // ИП
  };

  const legalStatusValidation = Yup.object().shape({
    legalStatus: Yup.string()
      .oneOf(Object.keys(legalStatusOptions))
      .required(''),
  });

  const component = (
    <CustomFormikRadio
      name="legalStatus"
      label={'Юридический статус'}
      options={legalStatusOptions}
      onSelect={handleSelectLegalStatus}
      default={legalStatus}
    />
  );

  const step: FormStepType = {
    component,
    header: 'Юридический статус',
    step: PerformerDataFormsEnum.LEGAL_STATUS,
    validationSchema: legalStatusValidation,
  };

  return step;
};

export default LegalStatusForm;
