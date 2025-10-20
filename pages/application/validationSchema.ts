import type { BitrixType } from '@common/types';

import * as Yup from 'yup';

export const initialValues: BitrixType.Body & { policy?: boolean } = {
  NAME: '',
  PHONE: '',
  COMMENTS: '',
  policy: false,
};

export const validationSchema = Yup.object().shape({
  NAME: Yup.string()
    .matches(/^[a-zа-я]{2,18}$/i, 'имя должно содержать от 2 до 18 букв')
    .required('обязательно для заполнения'),
  PHONE: Yup.string()
    .matches(/^\d{11}$/, 'номер должен содержать 11 цифр')
    .required('обязательно для заполнения'),
  COMMENTS: Yup.string().required('обязательно для заполнения'),
  policy: Yup.bool().isTrue(
    'подтвердите ознакомление с политикой конфиденциальности',
  ),
});
