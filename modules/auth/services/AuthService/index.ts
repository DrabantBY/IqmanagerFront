import { AuthApiService } from './AuthApiService';

export class AuthService {
  static fetchSmsCode(
    phone: string | number,
    isPerformer: boolean,
    isReset: boolean,
  ) {
    return isReset
      ? AuthApiService.resetSmsCode(phone, isPerformer)
      : AuthApiService.querySmsCode(phone, isPerformer);
  }
}
