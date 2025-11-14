import type { MainSearchType } from '@search/types';

import { SearchApiService } from './SearchApiService';

export class SearchService {
  static fetchList(
    params: MainSearchType.Params,
    signal: AbortSignal | null = null,
  ) {
    return SearchApiService.fetchList({ ...params }, signal);
  }
}
