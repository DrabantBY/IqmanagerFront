import Image from "next/image";
import FormikSingleImageUploadField from "../../Formik/Fields/FormikSingleImageUploadField";
import { FormStepType, PerformerDataFormsEnum } from "../PerformerDataModal";
import * as Yup from "yup";

interface Props {
  debug?: boolean;
}
const PassportPhotosForm = ({ debug = false }: Props) => {
  const component = (
    <>
      <FormikSingleImageUploadField
        label={"Фото главной страницы паспорта"}
        name="passportMainPhoto"
      />
      <FormikSingleImageUploadField
        label={"Фото страницы с регистрацией"}
        name="passportRegistrationPhoto"
      />

      <FormikSingleImageUploadField
        label={"Ваше фото с паспортом"}
        name="passportWithFacePhoto"
      >
        <div className="relative w-full h-48 my-4">
          <Image
            layout="fill"
            objectFit="cover"
            src={"/assets/misc/face_with_passport.jpg"}
            alt={"face with passport image"}
          />
        </div>
      </FormikSingleImageUploadField>
    </>
  );
  const normalSchema = Yup.object().shape({
    passportMainPhoto: Yup.mixed().required(),
    passportRegistrationPhoto: Yup.mixed().required(),
    passportWithFacePhoto: Yup.mixed().required(),
  });
  const debugSchema = Yup.object().shape({
    passportMainPhoto: Yup.mixed().notRequired(),
    passportRegistrationPhoto: Yup.mixed().notRequired(),
    passportWithFacePhoto: Yup.mixed().notRequired(),
  });
  const data: FormStepType = {
    component,
    header: "Фото паспорта",
    step: PerformerDataFormsEnum.PASSPORT_PHOTOS,
    validationSchema: debug ? debugSchema : normalSchema,
  };
  return data;
};

export default PassportPhotosForm;
