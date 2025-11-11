import { PostApiService } from './PostApiService';

export class PostService {
  static load(
    id: string | number,
    categoryId: string | number = -1,
    lg: string = 'en',
  ) {
    return PostApiService.fetchOne(id, categoryId, lg);
  }
}
