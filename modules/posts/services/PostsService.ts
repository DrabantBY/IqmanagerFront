import type { PostsType } from '@posts/types';
import type { BreadcrumbsType } from '@common/types';

import { PostsApiService } from '@posts/services';
import { BreadcrumbsService } from '@common/services';

export class PostsService {
  static async loadPostsPageData(
    queryParams: PostsType.QueryParams,
  ): Promise<[PostsType.List, BreadcrumbsType.Data]> {
    return await Promise.all([
      PostsApiService.getPosts(queryParams),
      BreadcrumbsService.fetchList(queryParams.id),
    ]);
  }
}
