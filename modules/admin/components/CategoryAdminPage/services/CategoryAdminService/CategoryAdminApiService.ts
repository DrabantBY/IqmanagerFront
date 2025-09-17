import type { AdminCategoryType } from '../../types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class CategoryAdminApiService {
  static async fetchList(id: string | number) {
    const response = await ApiService.get(API.ADMIN.CATEGORY.LIST(id));
    return (await response.json()) as {
      currentCategory: AdminCategoryType.Data;
      subCategories: AdminCategoryType.Data[];
    };
  }

  static async insertOne(body: Partial<AdminCategoryType.Data>) {
    const response = await ApiService.post(API.ADMIN.CATEGORY.INSERT(), {
      credentials: true,
      body: JSON.stringify(body),
    });
    return (await response.json()) as AdminCategoryType.Data;
  }

  static async upsertOne(body: Partial<AdminCategoryType.Data>) {
    const response = await ApiService.post(API.ADMIN.CATEGORY.UPSERT(), {
      credentials: true,
      body: JSON.stringify(body),
    });
    return (await response.json()) as AdminCategoryType.Data;
  }

  static async deleteOne(id: string | number) {
    const response = await ApiService.post(API.ADMIN.CATEGORY.DELETE(), {
      credentials: true,
      params: { id: `${id}` },
    });
    return (await response.json()) as AdminCategoryType.Data;
  }

  static async upsertImage(id: string | number, body: FormData) {
    const response = await ApiService.post(API.ADMIN.CATEGORY.UPSERT_IMG(id), {
      credentials: true,
      body,
    });

    return (await response.text()) as string;
  }
}
