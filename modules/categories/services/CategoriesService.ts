import type { BreadcrumbsType } from '@common/types';
import type { CategoriesType } from '@categories/types';

import { CategoriesApiService } from '@categories/services';
import { BreadcrumbsService } from '@common/services';

export class CategoriesService {
  static loadCategoriesPageData(): Promise<
    [CategoriesType.Menu[], CategoriesType.Popular[]]
  > {
    return Promise.all([
      CategoriesApiService.getMenu(),
      CategoriesApiService.getPopular(),
    ]);
  }

  static loadSubcategoriesPageData(
    id: number | string,
  ): Promise<
    [CategoriesType.Menu[], CategoriesType.Menu[], BreadcrumbsType.Data]
  > {
    return Promise.all([
      CategoriesApiService.getMenu(),
      CategoriesApiService.getSubmenu(id),
      BreadcrumbsService.fetchList(id),
    ]);
  }
}
