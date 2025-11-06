import type { ROLE_TYPE_ENUM } from '@common/enums';
import type { AuthType } from '@auth/types';

import { SignApiService } from './SignApiService';

export class SignService {
  static out(role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[]): SignApiService {
    return SignApiService.logout(role);
  }

  static user(role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[]) {
    return SignApiService.user(role);
  }

  static in(role: ROLE_TYPE_ENUM, body: AuthType.QueryBody) {
    return SignApiService.login(role, body);
  }
}
