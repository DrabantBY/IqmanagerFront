import { CategoriesApiService } from './CategoriesApiService';

export class CategoriesService {
  static loadCategoriesPageData() {
    return Promise.all([
      CategoriesApiService.fetchList(),
      CategoriesApiService.getPopularPosts(),
    ]);
  }

  static loadList() {
    return CategoriesApiService.fetchList();
  }

  static loadSubcategoriesPageData(id: number | string) {
    return Promise.all([
      CategoriesApiService.fetchList(),
      CategoriesApiService.fetchOne(id),
    ]);
  }

  static fetchOne(id: number | string) {
    return CategoriesApiService.fetchOne(id);
  }
}
