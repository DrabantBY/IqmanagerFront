import type { BreadcrumbsType } from '@common/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';
import { parseBreadcrumbs } from '@common/utils';

export class BreadcrumbsApiService {
  static async getList(id: number | string) {
    const response = await ApiService.get(API.CLIENT.CATEGORY.HISTORY(id));
    const data = (await response.json()) as BreadcrumbsType.Item[];
    return parseBreadcrumbs(data);
  }
}
