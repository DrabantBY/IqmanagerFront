import type { HomeTypes } from '@home/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class HomeApiService {
  static async getPopularCategories() {
    const response = await ApiService.get(API.CLIENT.POPULAR());
    return (await response.json()) as HomeTypes.PopularCategory[];
  }

  static async getPopularStars() {
    const response = await ApiService.get(API.CLIENT.STARS());
    return (await response.json()) as HomeTypes.PopularStar[];
  }

  static async getBanners() {
    const response = await ApiService.get(API.CLIENT.BANNERS());
    return (await response.json()) as HomeTypes.Banner[];
  }
}
