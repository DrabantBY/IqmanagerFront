import type { PostType } from '@common/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class PostApiService {
  static async fetchOne(id: string | number) {
    const response = await ApiService.get(API.CLIENT.POSTS.ITEM(id));

    return (await response.json()) as PostType.Description;
  }
}
