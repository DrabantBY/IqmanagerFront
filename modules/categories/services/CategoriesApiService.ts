import type { CategoriesType } from '@categories/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class CategoriesApiService {
  static async getList() {
    const response = await ApiService.get(API.CLIENT.CATEGORY.LIST());
    return (await response.json()) as CategoriesType.Menu[];
  }

  static async getSublist(id: number | string) {
    const response = await ApiService.get(API.CLIENT.CATEGORY.SUBLIST(id));
    return (await response.json()) as CategoriesType.Menu[];
  }

  static async getPopularPosts() {
    const response = await ApiService.get(API.CLIENT.POSTS.POPULAR());
    return (await response.json()) as CategoriesType.PopularPost[];
  }
}
