import type { PostsType } from '@posts/types';

import { BreadcrumbsService } from '@common/services';
import { PostsApiService } from './PostsApiService';

export class PostsService {
  static async loadPostsPageData(queries: PostsType.QueryParams) {
    return await Promise.all([
      PostsApiService.getPosts(queries),
      BreadcrumbsService.fetchList(queries.id),
    ]);
  }
}
