import { PostsAdminApiService } from './PostsAdminApiService';

export class PostsAdminService {
  static loadList(page: string | number, size: string | number) {
    return PostsAdminApiService.fetchList(page, size);
  }

  static async upsertBlock(id: string | number) {
    await PostsAdminApiService.upsertBlock(id);
  }

  static async deleteImage(imageId: string | number, postId: string | number) {
    await PostsAdminApiService.deleteImage(imageId, postId);
  }

  static async deleteVideo(id: string | number) {
    await PostsAdminApiService.deleteVideo(id);
  }
}
