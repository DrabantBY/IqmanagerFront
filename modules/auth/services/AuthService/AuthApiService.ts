import type { AuthType } from '@auth/types';

import { API } from '@common/const';
import { ROLE_TYPE_ENUM } from '@common/enums';
import { ApiService } from '@common/services';

export class AuthApiService {
  static async user(role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[]) {
    const response = await ApiService.get(
      role === ROLE_TYPE_ENUM.CUSTOMER
        ? API.CLIENT.USER()
        : role === ROLE_TYPE_ENUM.PERFORMER
          ? API.PERFORMER.USER()
          : API.ADMIN.USER(),
      { credentials: true },
    );

    return (await response.json()) as AuthType.User;
  }

  static async logout(role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[]) {
    await ApiService.post(
      role === ROLE_TYPE_ENUM.CUSTOMER
        ? API.CLIENT.LOGOUT()
        : role === ROLE_TYPE_ENUM.PERFORMER
          ? API.PERFORMER.LOGOUT()
          : API.ADMIN.LOGOUT(),
      { credentials: true },
    );
  }

  static async login({ role, ...body }: AuthType.LoginQueryBody) {
    const response = await ApiService.post(
      role === ROLE_TYPE_ENUM.CUSTOMER
        ? API.CLIENT.LOGIN()
        : role === ROLE_TYPE_ENUM.PERFORMER
          ? API.PERFORMER.LOGIN()
          : API.ADMIN.LOGIN(),
      {
        body: JSON.stringify(body),
        credentials: true,
      },
    );

    return (await response.json()) as {
      token: string;
      header: AuthType.User;
    };
  }

  static async signup({ role, ...body }: AuthType.SignupQueryBody) {
    const response = await ApiService.post(
      role === ROLE_TYPE_ENUM.CUSTOMER
        ? API.CLIENT.SIGNUP()
        : role === ROLE_TYPE_ENUM.PERFORMER
          ? API.PERFORMER.SIGNUP()
          : '',
      {
        body: JSON.stringify(body),
      },
    );

    return (await response.json()) as unknown;
  }

  static async querySmsCode(phone: string | number, isPerformer: boolean) {
    await ApiService.get(
      isPerformer
        ? API.PERFORMER.AUTH.QUERY_CODE()
        : API.CLIENT.AUTH.QUERY_CODE(),
      { params: { p: `${phone}` }, credentials: isPerformer },
    );
  }

  static async resetSmsCode(phone: string | number, isPerformer: boolean) {
    await ApiService.get(
      isPerformer
        ? API.PERFORMER.AUTH.RESET_CODE()
        : API.CLIENT.AUTH.RESET_CODE(),
      { params: { p: `${phone}` }, credentials: isPerformer },
    );
  }
}
