import type { AdminTypes } from '@admin/types';
import { ADMIN_SERVER_BASE } from 'consts/url';

export class ModerationAdminApiService {
  static async getPosts(
    params: { page: string; size: string } = { page: '0', size: '10' },
  ) {
    const searchParams = new URLSearchParams(params);

    const response = await fetch(
      `${ADMIN_SERVER_BASE}/api/getModerationPosts?${searchParams}`,
      {
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      },
    );
    return (await response.json()) as AdminTypes.PostResponse;
  }

  static async deletePostImage(params: { imageId: string; postId: string }) {
    await fetch(
      `${ADMIN_SERVER_BASE}/api/deleteImageFromPost?${new URLSearchParams(params)}`,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      },
    );
  }

  static async deletePostVideo(params: { id: string }) {
    await fetch(
      `${ADMIN_SERVER_BASE}/api/deleteVideoFromPost?${new URLSearchParams(params)}`,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      },
    );
  }
}
