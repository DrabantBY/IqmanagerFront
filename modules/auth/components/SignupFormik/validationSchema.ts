import type { AuthType } from '@auth/types';

import { ROLE_TYPE_ENUM } from '@common/enums';

import * as Yup from 'yup';

export const initialValues: AuthType.SignupQueryBody & {
  confirm: string;
  policy: boolean;
  contract: boolean;
} = {
  name: '',
  lastName: '',
  login: '',
  password: '',
  confirm: '',
  code: '',
  policy: true,
  contract: true,
  role: ROLE_TYPE_ENUM.CUSTOMER,
};

export const validationSchema = Yup.object().shape({
  name: Yup.string()
    .matches(/^[a-zа-я]{2,18}$/i, 'содержит от 2 до 18 букв')
    .required('обязательно для заполнения'),
  lastName: Yup.string()
    .matches(/^[a-zа-я]{2,18}$/i, 'содержит от 2 до 18 букв')
    .required('обязательно для заполнения'),
  login: Yup.string()
    // .matches(/^\+\d{11}$/, 'только знак + и 11 цифр')
    .required('обязательно для заполнения'),
  password: Yup.string()
    .min(4, 'не менее 4 символов')
    .required('обязательно для заполнения'),
  confirm: Yup.string()
    .oneOf([Yup.ref('password')], 'пароли не совпадают')
    .required('обязательно для заполнения'),
  code: Yup.string().required('обязательно для заполнения'),
  policy: Yup.boolean().oneOf([true], 'примите политику конфиденциальности'),
  contract: Yup.boolean().when('role', {
    is: ROLE_TYPE_ENUM.CUSTOMER,
    then: (schema) => schema.oneOf([true], 'примите условия договора-оферты'),
    otherwise: (schema) => schema.notRequired(),
  }),
});
