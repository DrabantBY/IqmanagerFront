import FormikSingleImageUploadField from '../../Formik/Fields/FormikSingleImageUploadField';
import * as Yup from 'yup';
import {
  FormStepType,
  PerformerDataFormsEnum,
} from '../model/types/performerDataTypes';

interface Props {
  debug?: boolean;
}
const PassportPhotosForm = ({ debug = false }: Props) => {
  const component = (
    <>
      <FormikSingleImageUploadField
        label={'Фото главной страницы паспорта'}
        description={'Загрузите фото главной страницы вашего паспорта:'}
        name="passportMain"
      />
      <FormikSingleImageUploadField
        label={'Фото страницы с регистрацией'}
        description={'Загрузите фото страницы паспорта с регистрацией:'}
        name="passportRegistration"
      />

      <FormikSingleImageUploadField
        label={'Ваше фото с паспортом'}
        description={'Загрузите ваше фото с паспортом:'}
        name="passportWithPerson"
      >
        {/* <div className="relative w-full h-48 my-4">
          <Image
            layout="fill"
            objectFit="cover"
            src={'/assets/misc/face_with_passport.jpg'}
            alt={'face with passport image'}
          />
        </div> */}
      </FormikSingleImageUploadField>
    </>
  );
  const normalSchema = Yup.object().shape({
    passportMain: Yup.mixed().required('Это обязательное поле'),
    passportRegistration: Yup.mixed().required('Это обязательное поле'),
    passportWithPerson: Yup.mixed().required('Это обязательное поле'),
  });
  const debugSchema = Yup.object().shape({
    passportMain: Yup.mixed().notRequired(),
    passportRegistration: Yup.mixed().notRequired(),
    passportWithPerson: Yup.mixed().notRequired(),
  });
  const data: FormStepType = {
    component,
    header: 'Фото паспорта',
    step: PerformerDataFormsEnum.PASSPORT_PHOTOS,
    validationSchema: debug ? debugSchema : normalSchema,
  };
  return data;
};

export default PassportPhotosForm;
