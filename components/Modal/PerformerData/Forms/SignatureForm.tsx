import CustomFormikCanvasInput from '../../Formik/Fields/CustomFormikCanvasInput';
import * as Yup from 'yup';
import {
  FormStepType,
  PerformerDataFormsEnum,
} from '../model/types/performerDataTypes';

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
    signature: Yup.mixed().required('Поле обязательно к заполнению'),
  });
  const debugSchema = Yup.object().shape({
    signature: Yup.mixed().notRequired(),
  });

  const data: FormStepType = {
    component,
    header: 'Ваша подпись',
    step: PerformerDataFormsEnum.SIGNATURE,
    validationSchema: debug ? debugSchema : normalSchema,
  };
  return data;
};

export default SignatureForm;
