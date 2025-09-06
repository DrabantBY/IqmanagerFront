import type { AdminTypes } from '@admin/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class PopularAdminApiService {
  static async fetchPosts() {
    const response = await ApiService.get(API.ADMIN.POPULAR.LIST(), {
      credentials: true,
    });
    return (await response.json()) as AdminTypes.PopularPost[];
  }

  static async insertPost(body: AdminTypes.PopularPostBody) {
    const response = await ApiService.post(API.ADMIN.POPULAR.INSERT(), {
      credentials: true,
      body: JSON.stringify(body),
    });

    return (await response.json()) as AdminTypes.PopularPost;
  }

  static async upsertPost(body: AdminTypes.PopularPostBody) {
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
