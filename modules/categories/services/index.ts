import { BreadcrumbsService } from '@common/services';
import { CategoriesApiService } from './CategoriesApiService';

export class CategoriesService {
  static loadCategoriesPageData() {
    return Promise.all([
      CategoriesApiService.getList(),
      CategoriesApiService.getPopularPosts(),
    ]);
  }

  static loadSubcategoriesPageData(id: number | string) {
    return Promise.all([
      CategoriesApiService.getList(),
      CategoriesApiService.getSublist(id),
      BreadcrumbsService.fetchList(id),
    ]);
  }
}
