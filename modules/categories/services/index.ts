import { BreadcrumbsService } from '@common/services';
import { CategoriesApiService } from './CategoriesApiService';

export class CategoriesService {
  static loadCategoriesPageData() {
    return Promise.all([
      CategoriesApiService.fetchList(),
      CategoriesApiService.getPopularPosts(),
    ]);
  }

  static loadSubcategoriesPageData(id: number | string) {
    return Promise.all([
      CategoriesApiService.fetchList(),
      CategoriesApiService.fetchOne(id),
      BreadcrumbsService.fetchList(id),
    ]);
  }

  static fetchOne(id: number | string) {
    return CategoriesApiService.fetchOne(id);
  }
}
