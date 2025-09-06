import type { AdminTypes } from '@admin/types';
import { PopularAdminApiService } from './PopularAdminApiService';

export class PopularAdminService {
  static loadList() {
    return PopularAdminApiService.fetchPosts();
  }

  static insertOne(body: AdminTypes.PopularPostBody) {
    return PopularAdminApiService.insertPost(body);
  }

  static upsertOne(body: AdminTypes.PopularPostBody) {
    return PopularAdminApiService.upsertPost(body);
  }

  static deleOne(id: string | number) {
    return PopularAdminApiService.deletePost(id);
  }
}
