import { ModerationAdminApiService } from './ModerationAdminApiService';

export class ModerationAdminService {
  static fetchAllPosts(params?: { page: string; size: string }) {
    return ModerationAdminApiService.getPosts(params);
  }

  static async deletePostImage(params: { imageId: string; postId: string }) {
    await ModerationAdminApiService.deletePostImage(params);
  }

  static async deletePostVideo(params: { id: string }) {
    await ModerationAdminApiService.deletePostVideo(params);
  }
}
