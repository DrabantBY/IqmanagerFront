import { HomeApiService } from './HomeApiService';

export class HomeService {
  static loadHomePageData() {
    return Promise.all([
      HomeApiService.getPopularCategories(),
      HomeApiService.getPopularStars(),
      HomeApiService.getBanners(),
    ]);
  }
}
