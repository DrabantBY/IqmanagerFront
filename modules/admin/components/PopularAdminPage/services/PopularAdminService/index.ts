import type { AdminPopularType } from '../../types';
import { PopularAdminApiService } from './PopularAdminApiService';

export class PopularAdminService {
  static loadList() {
    return PopularAdminApiService.fetchPosts();
  }

  static insertOne(body: AdminPopularType.RequestBody) {
    return PopularAdminApiService.insertPost(body);
  }

  static upsertOne(body: AdminPopularType.RequestBody) {
    return PopularAdminApiService.upsertPost(body);
  }

  static deleOne(id: string | number) {
    return PopularAdminApiService.deletePost(id);
  }
}
