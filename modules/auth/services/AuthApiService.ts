import { API } from '@common/const';
import { ApiService } from '@common/services';

export class AuthApiService {
  static querySmsCode(
    phone: string | number,
    isPerformer: boolean,
  ): Promise<Response> {
    const url = isPerformer
      ? API.PERFORMER.AUTH.QUERY_CODE()
      : API.CLIENT.AUTH.QUERY_CODE();

    const params = { p: `${phone}` };

    return ApiService.get(url, { params, credentials: isPerformer });
  }

  static resetSmsCode(
    phone: string | number,
    isPerformer: boolean,
  ): Promise<Response> {
    const url = isPerformer
      ? API.PERFORMER.AUTH.RESET_CODE()
      : API.CLIENT.AUTH.RESET_CODE();

    const params = { p: `${phone}` };

    return ApiService.get(url, { params, credentials: isPerformer });
  }
}
