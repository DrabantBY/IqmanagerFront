import { API } from '@common/const';
import { ApiService } from '@common/services';

export class AuthApiService {
  static async querySmsCode(phone: string | number, isPerformer: boolean) {
    await ApiService.get(
      isPerformer
        ? API.PERFORMER.AUTH.QUERY_CODE()
        : API.CLIENT.AUTH.QUERY_CODE(),
      { params: { p: `${phone}` }, credentials: isPerformer },
    );
  }

  static async resetSmsCode(phone: string | number, isPerformer: boolean) {
    await ApiService.get(
      isPerformer
        ? API.PERFORMER.AUTH.RESET_CODE()
        : API.CLIENT.AUTH.RESET_CODE(),
      { params: { p: `${phone}` }, credentials: isPerformer },
    );
  }
}
