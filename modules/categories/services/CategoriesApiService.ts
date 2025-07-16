import type { CategoriesType } from '@categories/types';

import { CLIENT_SERVER_BASE } from 'consts/url';

import { BreadcrumbsApiService } from '@common/services';

export class CategoriesApiService extends BreadcrumbsApiService {
  static async fetchMenu(): Promise<CategoriesType.Menu[]> {
    const response = await fetch(`${CLIENT_SERVER_BASE}/api/`);
    return await response.json();
  }

  static async fetchSubmenu(
    id: number | string,
  ): Promise<CategoriesType.Menu[]> {
    const response = await fetch(`${CLIENT_SERVER_BASE}/api/category/${id}`);
    return await response.json();
  }

  static async fetchPopular(): Promise<CategoriesType.Popular[]> {
    const response = await fetch(`${CLIENT_SERVER_BASE}/api/popularPosts`);
    return await response.json();
  }
}
