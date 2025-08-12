import { BreadcrumbsService } from '@common/services';
import { CategoriesApiService } from './CategoriesApiService';

export class CategoriesService {
  static loadCategoriesPageData() {
    return Promise.all([
      CategoriesApiService.getMenu(),
      CategoriesApiService.getPopular(),
    ]);
  }

  static loadSubcategoriesPageData(id: number | string) {
    return Promise.all([
      CategoriesApiService.getMenu(),
      CategoriesApiService.getSubmenu(id),
      BreadcrumbsService.fetchList(id),
    ]);
  }
}
