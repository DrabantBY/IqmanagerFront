import type { PostsType } from '@posts/types';

import { CLIENT_SERVER_BASE } from 'consts/url';

import { QUANTITY, CITY, COUNTRY, REGION } from '@common/const';
import { BreadcrumbsApiService } from '@common/services';

export class PostsApiService extends BreadcrumbsApiService {
  static async fetchPosts(
    params: PostsType.QueryParams,
  ): Promise<PostsType.List> {
    const queryParams = { ...params };

    queryParams.p ??= '0';
    queryParams.q ??= `${QUANTITY}`;
    queryParams.c ??= COUNTRY;
    queryParams.r ??= REGION;
    queryParams.city ??= CITY;
    queryParams.order ??= 'price,asc';

    const searchParams = new URLSearchParams(queryParams);

    const response = await fetch(
      `${CLIENT_SERVER_BASE}/api/posts?${searchParams}`,
    );

    return await response.json();
  }
}
