import type { SearchType } from '@search/types';

import { SearchApiService } from './SearchApiService';

export class SearchService {
  static fetchList(params: SearchType.Params) {
    return SearchApiService.fetchList(params);
  }
}
