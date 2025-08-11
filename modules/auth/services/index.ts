import { AuthApiService } from './AuthApiService';

export class AuthService {
  static fetchSmsCode(
    phone: string | number,
    isPerformer: boolean,
    isReset: boolean,
  ): Promise<Response> {
    return isReset
      ? AuthApiService.getSmsResetCode(phone, isPerformer)
      : AuthApiService.getSmsSignCode(phone, isPerformer);
  }
}
