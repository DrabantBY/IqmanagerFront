import { CategoriesApiService } from './CategoriesApiService';

export class CategoriesService {
  static loadPopularList() {
    return CategoriesApiService.fetchPopularList();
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
