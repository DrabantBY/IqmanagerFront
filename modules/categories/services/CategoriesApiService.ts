import type { CategoriesType } from '@categories/types';

import { CLIENT_SERVER_BASE } from 'consts/url';

export class CategoriesApiService {
  static async getMenu() {
    const response = await fetch(`${CLIENT_SERVER_BASE}/api/`);
    return (await response.json()) as CategoriesType.Menu[];
  }

  static async getSubmenu(id: number | string) {
    const response = await fetch(`${CLIENT_SERVER_BASE}/api/category/${id}`);
    return (await response.json()) as CategoriesType.Menu[];
  }

  static async getPopular() {
    const response = await fetch(`${CLIENT_SERVER_BASE}/api/popularPosts`);
    return (await response.json()) as CategoriesType.PopularPost[];
  }
}
