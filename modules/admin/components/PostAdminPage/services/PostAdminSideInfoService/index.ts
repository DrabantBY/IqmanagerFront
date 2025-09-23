import type { AdminPostType } from '../../types';
import { PostAdminSideInfoApiService } from './PostAdminSideInfoApiServide';

export class PostAdminSideInfoService {
  static loadList(id: string | number) {
    return PostAdminSideInfoApiService.fetchList(id);
  }

  static insertOne(id: string | number, body: Partial<AdminPostType.SideInfo>) {
    return PostAdminSideInfoApiService.insertOne(id, body);
  }

  static upsertOne(id: string | number, body: Partial<AdminPostType.SideInfo>) {
    return PostAdminSideInfoApiService.upsertOne(id, body);
  }

  static deleteOne(id: string | number) {
    return PostAdminSideInfoApiService.deleteOne(id);
  }
}
