import type { PostsType } from '@posts/types';

import { CategoriesService } from '@categories/services';

import { PostsApiService } from './PostsApiService';

export class PostsService {
  static async loadPostsPageData(queries: PostsType.QueryParams) {
    return await Promise.all([
      PostsApiService.fetchList(queries),
      CategoriesService.fetchOne(queries.idParent!),
    ]);
  }
}
