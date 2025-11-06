import type { AuthType } from '@auth/types';

import { API } from '@common/const';
import { ROLE_TYPE_ENUM } from '@common/enums';
import { ApiService } from '@common/services';

export class SignApiService {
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

  static async login({ role, password, phone }: AuthType.QueryBody) {
    const response = await ApiService.post(
      role === ROLE_TYPE_ENUM.CUSTOMER
        ? API.CLIENT.LOGIN()
        : role === ROLE_TYPE_ENUM.PERFORMER
          ? API.PERFORMER.LOGIN()
          : API.ADMIN.LOGIN(),
      {
        body: JSON.stringify({ username: phone, password }), //TODO fix server request
        credentials: true,
      },
    );

    return (await response.json()) as {
      message: string;
      header: AuthType.User;
    };
  }
}
