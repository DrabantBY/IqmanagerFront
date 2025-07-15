import type { CategoriesType } from '@categories/types';
import { CategoriesApiService } from '@categories/services';

export class CategoriesService {
  static async loadCategoriesPageData(): Promise<
    [CategoriesType.Menu[], CategoriesType.Popular[]]
  > {
    return await Promise.all([
      CategoriesApiService.fetchMenu(),
      CategoriesApiService.fetchPopular(),
    ]);
  }

  static async loadSubcategoriesPageData(
    id: number | string,
  ): Promise<
    [
      CategoriesType.Menu[],
      CategoriesType.Menu[],
      CategoriesType.BreadcrumbSrc[],
    ]
  > {
    return await Promise.all([
      CategoriesApiService.fetchMenu(),
      CategoriesApiService.fetchSubmenu(id),
      CategoriesApiService.fetchBreadcrumbs(id),
    ]);
  }
}
