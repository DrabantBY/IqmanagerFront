import type { BreadcrumbsType } from '@common/types';

import { BreadcrumbsApiService } from '@common/services';

export class BreadcrumbsService {
  static fetchList(id: number | string): Promise<BreadcrumbsType.Data> {
    return BreadcrumbsApiService.getList(id);
  }
}
