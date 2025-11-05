import type { PostType } from '@common/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class PostAdminSideInfoApiService {
  static async fetchList(id: string | number) {
    const response = await ApiService.get(API.ADMIN.POSTS.SIDE_INFO(id), {
      credentials: true,
    });

    return (await response.json()) as PostType.SideInfo[];
  }

  static async insertOne(
    id: string | number,
    body: Partial<PostType.SideInfo>,
  ) {
    const response = await ApiService.post(API.ADMIN.POSTS.SIDE_INFO(id), {
      credentials: true,
      body: JSON.stringify(body),
    });

    return (await response.json()) as PostType.SideInfo;
  }

  static async upsertOne(
    id: string | number,
    body: Partial<PostType.SideInfo>,
  ) {
    const response = await ApiService.put(API.ADMIN.POSTS.SIDE_INFO(id), {
      credentials: true,
      body: JSON.stringify(body),
    });

    return (await response.json()) as PostType.SideInfo;
  }

  static async deleteOne(id: string | number) {
    await ApiService.delete(API.ADMIN.POSTS.SIDE_INFO(id), {
      credentials: true,
    });
  }
}
