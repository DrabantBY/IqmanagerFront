import type { AdminTypes } from '@admin/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class CategoryAdminApiService {
  static async fetchList(id: string | number) {
    const response = await ApiService.get(API.ADMIN.CATEGORY.LIST(id));
    return (await response.json()) as {
      currentCategory: AdminTypes.Category;
      subCategories: AdminTypes.Category[];
    };
  }

  static async insertOne(body: Partial<AdminTypes.Category>) {
    const response = await ApiService.post(API.ADMIN.CATEGORY.INSERT(), {
      credentials: true,
      body: JSON.stringify(body),
    });
    return (await response.json()) as AdminTypes.Category;
  }

  static async upsertOne(body: Partial<AdminTypes.Category>) {
    const response = await ApiService.post(API.ADMIN.CATEGORY.UPSERT(), {
      credentials: true,
      body: JSON.stringify(body),
    });
    return (await response.json()) as AdminTypes.Category;
  }

  static async deleteOne(id: string | number) {
    const response = await ApiService.post(API.ADMIN.CATEGORY.DELETE(), {
      credentials: true,
      params: { id: `${id}` },
    });
    return (await response.json()) as AdminTypes.Category;
  }

  static async upsertImage(id: string | number, body: FormData) {
    await ApiService.post(API.ADMIN.CATEGORY.UPSERT_IMG(id), {
      credentials: true,
      body,
    });
  }
}
