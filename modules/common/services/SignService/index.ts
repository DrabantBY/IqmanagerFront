import { SignApiService } from './SignApiService';

export class SignService {
  static out() {
    return SignApiService.logout();
  }
}
