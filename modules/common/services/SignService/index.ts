import type { ROLE_TYPE_ENUM } from '@common/enums';

import { SignApiService } from './SignApiService';

export class SignService {
  static out() {
    return SignApiService.logout();
  }

  static user(role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[]) {
    return SignApiService.user(role);
  }
}
