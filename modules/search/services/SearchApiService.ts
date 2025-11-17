import { type PostType } from '@common/types';
import type { SearchType } from '../types';

import { API, DEFAULT_QUANTITY } from '@common/const';
import { ApiService } from '@common/services';

export class SearchApiService {
  static async fetchList({ signal = null, ...params }: SearchType.Params) {
    params.page = `${(Number(params.page) || 1) - 1}`;
    params.quantity ??= `${DEFAULT_QUANTITY}`;
    const response = await ApiService.get(API.CLIENT.SEARCH(), {
      params,
      signal,
    });
    return (await response.json()) as PostType.List;
  }
}
