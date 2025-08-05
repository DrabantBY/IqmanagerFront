import type { AdminTypes } from '@admin/types';
import { PopularAdminApiService } from './PopularAdminApiService';

export class PopularAdminService {
  static getList() {
    return PopularAdminApiService.getPosts();
  }

  static addOne(body: AdminTypes.PopularPostBody) {
    return PopularAdminApiService.addPost(body);
  }

  static upsertOne(body: AdminTypes.PopularPostBody) {
    return PopularAdminApiService.upsertPost(body);
  }

  static deleOne(id: string | number) {
    return PopularAdminApiService.deletePost(id);
  }
}
