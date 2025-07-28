import { AuthApiService } from '@auth/services';

export class AuthService {
  static async fetchSmsCode(
    phone: string | number,
    isPerformer: boolean,
    isReset: boolean,
  ): Promise<Response> {
    return isReset
      ? AuthApiService.fetchSmsResetCode(phone, isPerformer)
      : AuthApiService.fetchSmsSignCode(phone, isPerformer);
  }
}
