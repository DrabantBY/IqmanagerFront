import type { AdminPopularType } from '../../types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class PopularAdminApiService {
  static async fetchPosts() {
    const response = await ApiService.get(API.ADMIN.POPULAR.LIST(), {
      credentials: true,
    });
    return (await response.json()) as AdminPopularType.Data[];
  }

  static async insertPost(body: AdminPopularType.RequestBody) {
    const response = await ApiService.post(API.ADMIN.POPULAR.INSERT(), {
      credentials: true,
      body: JSON.stringify(body),
    });

    return (await response.json()) as AdminPopularType.Data;
  }

  static async upsertPost(body: AdminPopularType.RequestBody) {
    await ApiService.put(API.ADMIN.POPULAR.UPSERT(), {
      credentials: true,
      body: JSON.stringify(body),
    });
  }

  static async deletePost(id: string | number) {
    await ApiService.delete(API.ADMIN.POPULAR.DELETE(id), {
      credentials: true,
    });
  }
}
