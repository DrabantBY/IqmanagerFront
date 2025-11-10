import type { AuthType } from '@auth/types';

import { ROLE_TYPE_ENUM } from '@common/enums';

import * as Yup from 'yup';

export const initialValues: AuthType.LoginQueryBody = {
  username: '',
  password: '',
  role: ROLE_TYPE_ENUM.CUSTOMER,
};

export const validationSchema = Yup.object().shape({
  username: Yup.string()
    // .matches(/^\+\d{11}$/, 'только знак + и 11 цифр')
    .required('обязательно для заполнения'),
  password: Yup.string()
    .min(4, 'не менее 4 символов')
    .required('обязательно для заполнения'),
});
