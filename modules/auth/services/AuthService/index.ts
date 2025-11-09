import type { AuthType } from '@auth/types';
import type { ROLE_TYPE_ENUM } from '@common/enums';

import { AuthApiService } from './AuthApiService';

export class AuthService {
  static logout(role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[]) {
    return AuthApiService.logout(role);
  }

  static user(role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[]) {
    return AuthApiService.user(role);
  }

  static login(body: AuthType.LoginQueryBody) {
    return AuthApiService.login(body);
  }

  static async signup(body: AuthType.SignupQueryBody) {
    const { phone, role } = await AuthApiService.signup(body);
    return await AuthApiService.login({
      username: phone,
      password: body.password,
      role,
    });
  }

  static fetchSmsCode(phone: string, role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[]) {
    return AuthApiService.fetchSmsCode(phone, role);
  }

  static resetSmsCode(phone: string, role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[]) {
    return AuthApiService.resetSmsCode(phone, role);
  }

  static resetPassword(body: AuthType.ResetQueryBody) {
    return AuthApiService.resetPassword(body);
  }
}
