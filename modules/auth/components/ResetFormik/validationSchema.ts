import type { AuthType } from '@auth/types';

import { ROLE_TYPE_ENUM } from '@common/enums';

import * as Yup from 'yup';

export const initialValues: AuthType.ResetQueryBody & { confirm: string } = {
  login: '',
  code: '',
  password: '',
  confirm: '',
  role: ROLE_TYPE_ENUM.CUSTOMER,
};

export const validationSchema = Yup.object().shape({
  login: Yup.string()
    // .matches(/^\+\d{11}$/, 'только знак + и 11 цифр')
    .required('обязательно для заполнения'),
  code: Yup.string().required('обязательно для заполнения'),
  password: Yup.string()
    .min(4, 'не менее 4 символов')
    .required('обязательно для заполнения'),
  confirm: Yup.string()
    .oneOf([Yup.ref('password')], 'пароли не совпадают')
    .required('обязательно для заполнения'),
});
