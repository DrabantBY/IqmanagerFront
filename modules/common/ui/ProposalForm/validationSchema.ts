import * as Yup from 'yup';

type ApplicationFormValues = {
  name: string;
  phone: string;
  comments: string;
  policy: boolean;
};

export const initialValues: ApplicationFormValues = {
  name: '',
  phone: '',
  comments: '',
  policy: false,
};

export const validationSchema = Yup.object().shape({
  name: Yup.string()
    .matches(/^\w{2,18}$/, 'имя должно содержать от 2 до 18 букв')
    .required('обязательно для заполнения'),
  phone: Yup.string()
    .matches(/^\d{11}$/, 'номер должен содержать 11 цифр')
    .required('обязательно для заполнения'),
  comments: Yup.string().required('обязательно для заполнения'),
  policy: Yup.bool().isTrue(
    'подтвердите ознакомление с политикой конфиденциальности',
  ),
});
