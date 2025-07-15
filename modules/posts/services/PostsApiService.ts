import type { PostsType } from '@posts/types';

import { CLIENT_SERVER_BASE } from 'consts/url';

import { BreadcrumbsApiService } from '@common/services';

export class PostsApiService extends BreadcrumbsApiService {
  static async fetchPosts(
    queryParams: PostsType.QueryParams,
  ): Promise<PostsType.List> {
    const searchParams = new URLSearchParams(queryParams);

    const response = await fetch(
      `${CLIENT_SERVER_BASE}/api/posts?${searchParams}`,
    );

    return await response.json();
  }
}
