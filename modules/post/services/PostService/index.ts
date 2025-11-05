import { PostApiService } from './PostApiService';

export class PostService {
  static load(id: string | number) {
    return PostApiService.fetchOne(id);
  }
}
