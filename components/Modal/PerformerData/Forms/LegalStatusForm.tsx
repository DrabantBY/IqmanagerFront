import { useState } from "react";
import CustomFormikRadio from "../../Formik/Fields/CustomFormikRadio";
import { FormStepType, PerformerDataFormsEnum } from "../PerformerDataModal";
import * as Yup from "yup";

const LegalStatusForm = ({
  setLegalStatus,
  legalStatus,
}: {
  setLegalStatus: React.Dispatch<React.SetStateAction<LegalStatusEnum>>;
  legalStatus: LegalStatusEnum;
}) => {
  // const [legalStatus, setLegalStatus] = useState<LegalStatusEnum>(
  //   LegalStatusEnum.SELF_EMPLOYED
  // );
  const handleSelectLegalStatus = (s: LegalStatusEnum) => {
    setLegalStatus(s);
  };
  const legalStatusOptions: {
    [key in LegalStatusEnum]: string;
  } = {
    SELF_EMPLOYED: "Самозанятый", //самозанятый
    NATURAL_PERSON: "Физическое лицо", // физлицо
    LEGAL_PERSON: "Юридическое лицо", //юрлицо
    INDIVIDUAL_ENTREPRENEUR: "Индивидуальный предприниматель", // ИП
  };
  const legalStatusValidation = Yup.object().shape({
    legalStatus: Yup.string().oneOf(Object.keys(legalStatusOptions)).required(),
  });

  const component = (
    <CustomFormikRadio
      name="legalStatus"
      label="Legal Status"
      options={legalStatusOptions}
      onSelect={handleSelectLegalStatus}
      default={legalStatus}
    />
  );

  const step: FormStepType = {
    component,
    header: "Юридический статус",
    step: PerformerDataFormsEnum.LEGAL_STATUS,
    validationSchema: legalStatusValidation,
  };

  return step;
};

export enum LegalStatusEnum {
  SELF_EMPLOYED = "SELF_EMPLOYED", //самозанятый
  NATURAL_PERSON = "NATURAL_PERSON", // физлицо
  LEGAL_PERSON = "LEGAL_PERSON", //юрлицо
  INDIVIDUAL_ENTREPRENEUR = "INDIVIDUAL_ENTREPRENEUR", // ИП
}

export default LegalStatusForm;
