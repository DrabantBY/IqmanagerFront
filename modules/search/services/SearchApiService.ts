import { type PostType } from '@common/types';
import type { MainSearchType } from '../types';

import { API, DEFAULT_QUANTITY } from '@common/const';
import { ApiService } from '@common/services';

export class SearchApiService {
  static async fetchList(
    params: MainSearchType.Params,
    signal: AbortSignal | null,
  ) {
    params.p = `${(Number(params.p) || 1) - 1}`;
    params.q ??= `${DEFAULT_QUANTITY}`;
    const response = await ApiService.get(API.CLIENT.SEARCH(), {
      params,
      signal,
    });
    return (await response.json()) as PostType.List;
  }
}
