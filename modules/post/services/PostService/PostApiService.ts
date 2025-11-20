import { CommonType, PostType } from '@common/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class PostApiService {
  static async fetchOne(
    id: string | number,
    categoryId: string | number = 1665,
    lg: string = 'en',
  ) {
    const response = await ApiService.get(API.CLIENT.POSTS.ITEM(id), {
      params: { categoryId: `${categoryId}`, lg },
    });

    return (await response.json()) as PostType.Description;
  }

  static async fetchProposal(
    postId: string | number,
    categoryId: string | number = 1665,
  ) {
    const response = await ApiService.get(
      API.CLIENT.POSTS.PROPOSAL(postId, categoryId),
    );

    return (await response.json()) as CommonType.Proposal[];
  }
}
