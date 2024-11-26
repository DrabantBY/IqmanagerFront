import CustomFormikCanvasInput from "../../Formik/Fields/CustomFormikCanvasInput";
import { FormStepType, PerformerDataFormsEnum } from "../PerformerDataModal";
import * as Yup from "yup";
import { useTranslation } from "next-i18next";

interface Props {
  debug?: boolean;
}
const SignatureForm = ({ debug = false }: Props) => {
  const component = (
    <>
      <CustomFormikCanvasInput fieldName="signature" />
    </>
  );
  const normalSchema = Yup.object().shape({
    signature: Yup.mixed().required(),
  });
  const debugSchema = Yup.object().shape({
    signature: Yup.mixed().notRequired(),
  });
  const { t } = useTranslation("modals");
  const data: FormStepType = {
    component,
    header: t("your-signature"),
    step: PerformerDataFormsEnum.SIGNATURE,
    validationSchema: debug ? debugSchema : normalSchema,
  };
  return data;
};

export default SignatureForm;
