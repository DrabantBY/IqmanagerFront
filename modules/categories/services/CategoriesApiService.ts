import type { CategoriesType } from '@categories/types';

export class CategoriesApiService {
  static async fetchMenu(): Promise<CategoriesType.Menu[]> {
    const response = await fetch('http://localhost:8081/api/');
    return await response.json();
  }

  static async fetchSubmenu(
    id: number | string,
  ): Promise<CategoriesType.Menu[]> {
    const response = await fetch(`http://localhost:8081/api/category/${id}`);
    return await response.json();
  }

  static async fetchPopular(): Promise<CategoriesType.Popular[]> {
    const response = await fetch('http://localhost:8081/api/pop');
    return await response.json();
  }

  static async fetchBreadcrumbs(
    id: number | string,
  ): Promise<CategoriesType.BreadcrumbSrc[]> {
    const response = await fetch(`http://localhost:8081/api/history/${id}`);
    return await response.json();
  }
}
