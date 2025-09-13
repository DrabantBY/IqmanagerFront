import type { AdminTypes } from '@admin/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class PostsAdminApiService {
  static async fetchList(page: number | string, size: number | string) {
    const response = await ApiService.get(API.ADMIN.POSTS.LIST(), {
      credentials: true,
      params: { page: `${page}`, size: `${size}` },
    });

    return (await response.json()) as {
      post: AdminTypes.Post[];
      size: number;
    };
  }

  static async deleteImage(imageId: string | number, postId: string | number) {
    await ApiService.delete(API.ADMIN.POSTS.DELETE_IMAGE(), {
      credentials: true,
      params: { imageId: `${imageId}`, postId: `${postId}` },
    });
  }

  static async deleteVideo(id: string | number) {
    await ApiService.delete(API.ADMIN.POSTS.DELETE_VIDEO(), {
      credentials: true,
      params: { id: `${id}` },
    });
  }

  static async upsertBlock(id: string | number) {
    await ApiService.patch(API.ADMIN.POSTS.UPSERT_BLOCK(id), {
      credentials: true,
    });
  }
}
