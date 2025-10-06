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
    queries: PostsType.QueryParams,
  ): Promise<PostsType.List> {
    const params = { ...queries };

    params.page ??= `${DEFAULT_PAGE}`;
    params.quantity ??= `${DEFAULT_QUANTITY}`;
    params.country ??= COUNTRY;
    params.region ??= REGION;
    params.city ??= CITY;
    delete params.idParent;

    const response = await ApiService.get(API.CLIENT.POSTS.LIST(), { params });

    return await response.json();
  }
}
