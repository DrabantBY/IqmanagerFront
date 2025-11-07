import type { AuthType } from '@auth/types';

import { ROLE_TYPE_ENUM } from '@common/enums';

import * as Yup from 'yup';

export const initialValues: AuthType.QueryBody = {
  username: '',
  password: '',
  phone: '',
  role: ROLE_TYPE_ENUM.CUSTOMER,
};

export const validationSchema = Yup.object().shape({
  username: Yup.string()
    .matches(/^[a-zа-я]{2,18}$/i, 'должно содержать от 2 до 18 букв')
    .required('обязательно для заполнения'),
  phone: Yup.string()
    .matches(/^\+\d{11}$/, 'должен содержать знак + и 11 цифр')
    .required('обязательно для заполнения'),
  password: Yup.string()
    .min(4, 'не менее 4 символов')
    .required('обязательно для заполнения'),
});
