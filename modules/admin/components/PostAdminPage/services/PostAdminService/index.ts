import type { AdminPostType } from '../../types';
import { PostAdminApiService } from './PostAdminApiService';

export class PostAdminService {
  static loadList(params: Partial<AdminPostType.Filters>) {
    return PostAdminApiService.fetchList(params);
  }

  static upsertBlock(id: string | number) {
    return PostAdminApiService.upsertBlock(id);
  }

  static upsertLike(id: string | number) {
    return PostAdminApiService.upsertLike(id);
  }

  static upsertBudget(id: string | number) {
    return PostAdminApiService.upsertBudget(id);
  }

  static upsertStar(id: string | number) {
    return PostAdminApiService.upsertStar(id);
  }

  static upsertMainImage(id: string | number, body: FormData) {
    return PostAdminApiService.upsertMainImage(id, body);
  }

  static deleteMainImage(id: string | number) {
    return PostAdminApiService.deleteMainImage(id);
  }

  static deleteVideo(id: string | number) {
    return PostAdminApiService.deleteVideo(id);
  }

  static upsertImages(id: string | number, body: FormData) {
    return PostAdminApiService.upsertImages(id, body);
  }

  static deleteImage(postId: string | number, imageId: string | number) {
    return PostAdminApiService.deleteImage(postId, imageId);
  }

  static upsertDocs(id: string | number, body: FormData) {
    return PostAdminApiService.upsertDocs(id, body);
  }

  static deleteDoc(postId: string | number, docId: string | number) {
    return PostAdminApiService.deleteDoc(postId, docId);
  }
}
