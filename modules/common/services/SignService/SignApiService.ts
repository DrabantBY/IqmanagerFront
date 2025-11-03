import { API } from '@common/const';
import { ApiService } from '@common/services';

export class SignApiService {
  static async logout() {
    await ApiService.post(API.CLIENT.LOGOUT());
  }
}
