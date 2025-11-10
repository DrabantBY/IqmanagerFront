import type { PostType } from '@common/types';
import type { STATUS_TYPE_ENUM } from '@common/enums';
import type { AdminPostType } from '../../types';

import { PostAdminApiService } from './PostAdminApiService';

export class PostAdminService {
  static loadList(params: Partial<AdminPostType.Filters>) {
    return PostAdminApiService.fetchList(params);
  }

  static loadOne(id: string | number) {
    return PostAdminApiService.fetchOne(id);
  }

  static upsertOne(body: Partial<AdminPostType.BodyRequest>) {
    return PostAdminApiService.upsertOne(body);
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

  static upsertStatus(id: string | number, status: STATUS_TYPE_ENUM) {
    return PostAdminApiService.upsertStatus(id, status);
  }

  static upsertOwner(postId: string | number, ownerId: string | number) {
    return PostAdminApiService.upsertOwner(postId, ownerId);
  }

  static upsertMainImage(id: string | number, body: FormData) {
    return PostAdminApiService.upsertMainImage(id, body);
  }

  static upsertExtra(id: string | number, body: Partial<PostType.Extra>) {
    return PostAdminApiService.upsertExtra(id, body);
  }

  static upsertRate(id: string | number, body: Partial<PostType.Rate>[]) {
    return PostAdminApiService.upsertRate(id, body);
  }

  static upsertRateImages(id: string | number, body: FormData) {
    return PostAdminApiService.upsertRateImages(id, body);
  }

  static deleteMainImage(id: string | number) {
    return PostAdminApiService.deleteMainImage(id);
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

  static upsertVideoLink(id: string | number, video: string) {
    return PostAdminApiService.upsertVideoLink(id, video);
  }

  static upsertVideoFile(id: string | number, body: FormData) {
    return PostAdminApiService.upsertVideoFile(id, body);
  }

  static deleteVideo(id: string | number) {
    return PostAdminApiService.deleteVideo(id);
  }
}
