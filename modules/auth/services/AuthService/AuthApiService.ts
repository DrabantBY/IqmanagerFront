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
        ? API.CLIENT.AUTH.LOGOUT()
        : role === ROLE_TYPE_ENUM.PERFORMER
          ? API.PERFORMER.AUTH.LOGOUT()
          : API.ADMIN.AUTH.LOGOUT(),
      { credentials: true },
    );
  }

  static async login({ role, username, password }: AuthType.LoginQueryBody) {
    const response = await ApiService.post(
      role === ROLE_TYPE_ENUM.CUSTOMER
        ? API.CLIENT.AUTH.LOGIN()
        : role === ROLE_TYPE_ENUM.PERFORMER
          ? API.PERFORMER.AUTH.LOGIN()
          : API.ADMIN.AUTH.LOGIN(),
      {
        body: JSON.stringify({
          password,
          username: username.replace(/\s/g, ''),
        }),
        credentials: true,
      },
    );

    return (await response.json()) as {
      token: string;
      header: AuthType.User;
    };
  }

  static async signup({ role, login, ...body }: AuthType.SignupQueryBody) {
    const response = await ApiService.post(
      role === ROLE_TYPE_ENUM.CUSTOMER
        ? API.CLIENT.AUTH.SIGNUP()
        : API.PERFORMER.AUTH.SIGNUP(),
      {
        body: JSON.stringify({ ...body, login: login.replace(/\s/g, '') }),
        credentials: true,
      },
    );

    return (await response.json()) as AuthType.SignupQueryReply;
  }

  static async fetchSmsCode(
    phone: string,
    role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[],
  ) {
    await ApiService.get(
      role === ROLE_TYPE_ENUM.CUSTOMER
        ? API.CLIENT.AUTH.QUERY_CODE()
        : API.PERFORMER.AUTH.QUERY_CODE(),
      {
        params: { p: `${phone.replace(/\s/g, '')}` },
        credentials: true,
      },
    );
  }

  static async resetSmsCode(
    phone: string,
    role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[],
  ) {
    await ApiService.get(
      role === ROLE_TYPE_ENUM.CUSTOMER
        ? API.CLIENT.AUTH.RESET_CODE()
        : API.PERFORMER.AUTH.RESET_CODE(),
      {
        params: { p: `${phone.replace(/\s/g, '')}` },
        credentials: true,
      },
    );
  }

  static async resetPassword({
    role,
    login,
    ...other
  }: AuthType.ResetQueryBody) {
    await ApiService.post(
      role === ROLE_TYPE_ENUM.CUSTOMER
        ? API.CLIENT.AUTH.RESET_PASSWORD()
        : API.PERFORMER.AUTH.RESET_PASSWORD(),
      {
        body: JSON.stringify({ ...other, login: login.replace(/\s/g, '') }),
        credentials: true,
      },
    );
  }
}
