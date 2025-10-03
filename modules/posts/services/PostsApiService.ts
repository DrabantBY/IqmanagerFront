import type { PostsType } from '@posts/types';

import {
  DEFAULT_QUANTITY,
  DEFAULT_PAGE,
  CITY,
  COUNTRY,
  REGION,
  API,
} from '@common/const';
import { ApiService } from '@common/services';

export class PostsApiService {
  static async fetchList(
    queries: PostsType.QueryParams & { idParent?: string },
  ): Promise<PostsType.List> {
    const params = { ...queries };

    params.p ??= `${DEFAULT_PAGE}`;
    params.q ??= `${DEFAULT_QUANTITY}`;
    params.c ??= COUNTRY;
    params.r ??= REGION;
    params.city ??= CITY;
    delete params.idParent;

    const response = await ApiService.get(API.CLIENT.POSTS.LIST(), { params });

    return await response.json();
  }
}
