import type { PostType } from '@common/types';
import type { PostsType } from '@posts/types';

import { DEFAULT_QUANTITY, CITY, COUNTRY, REGION, API } from '@common/const';

import { ApiService } from '@common/services';

export class PostsApiService {
  static async fetchList({ idParent, ...params }: PostsType.QueryParams) {
    params.page = `${(Number(params.page) || 1) - 1}`;
    params.quantity ??= `${DEFAULT_QUANTITY}`;
    params.country ??= COUNTRY;
    params.region ??= REGION;
    params.city ??= CITY;

    const response = await ApiService.get(API.CLIENT.POSTS.LIST(), { params });

    return (await response.json()) as PostType.List;
  }
}
