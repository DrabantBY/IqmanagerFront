import type { PostsType } from '@posts/types';

import { BreadcrumbsService } from '@common/services';
import { CategoriesService } from '@categories/services';

import { PostsApiService } from './PostsApiService';

export class PostsService {
  static async loadPostsPageData(
    queries: PostsType.QueryParams & { idParent: string },
  ) {
    return await Promise.all([
      PostsApiService.fetchList(queries),
      BreadcrumbsService.fetchList(queries.id),
      CategoriesService.fetchOne(queries.idParent),
    ]);
  }
}
