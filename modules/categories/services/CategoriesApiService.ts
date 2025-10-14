import type { CommonType } from '@common/types';
import type { CategoriesType } from '@categories/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class CategoriesApiService {
  static async fetchList() {
    const response = await ApiService.get(API.CLIENT.CATEGORY.LIST());
    return (await response.json()) as CategoriesType.Data[];
  }

  static async fetchOne(id: number | string) {
    const response = await ApiService.get(API.CLIENT.CATEGORY.ITEM(id));
    return (await response.json()) as CategoriesType.Category;
  }

  static async getPopularPosts() {
    const response = await ApiService.get(API.CLIENT.POSTS.POPULAR());
    return (await response.json()) as CommonType.Post[];
  }
}
