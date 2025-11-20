import { PostApiService } from './PostApiService';

export class PostService {
  static loadPostDetails(
    id: string | number,
    categoryId?: string | number,
    lg?: string,
  ) {
    return PostApiService.fetchOne(id, categoryId, lg);
  }

  static loadPostProposals(
    postId: string | number,
    categoryId?: string | number,
  ) {
    return PostApiService.fetchProposal(postId, categoryId);
  }
}
