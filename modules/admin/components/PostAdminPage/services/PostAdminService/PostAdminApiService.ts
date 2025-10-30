import type { PostType } from '@common/types';
import type { AdminPostType } from '../../types';

import { API } from '@common/const';
import { ApiService } from '@common/services';
import { POST_STATUS_ENUM } from '@admin/components/PostAdminPage/const';

export class PostAdminApiService {
  static async fetchList(params: Partial<AdminPostType.Filters>) {
    const response = await ApiService.get(API.ADMIN.POSTS.LIST(), {
      credentials: true,
      params,
    });

    return (await response.json()) as AdminPostType.FetchResponse;
  }

  static async fetchOne(id: string | number) {
    const response = await ApiService.get(API.ADMIN.POSTS.ITEM(id), {
      credentials: true,
    });

    return (await response.json()) as AdminPostType.Description;
  }

  static async upsertOne(body: Partial<AdminPostType.BodyRequest>) {
    const response = await ApiService.post(API.ADMIN.POSTS.UPSERT(), {
      credentials: true,
      body: JSON.stringify(body),
    });

    return (await response.json()) as AdminPostType.Description;
  }

  static async upsertBlock(id: string | number) {
    await ApiService.patch(API.ADMIN.POSTS.UPSERT_BLOCK(id), {
      credentials: true,
    });
  }

  static async upsertLike(id: string | number) {
    await ApiService.patch(API.ADMIN.POSTS.UPSERT_LIKE(id), {
      credentials: true,
    });
  }

  static async upsertBudget(id: string | number) {
    await ApiService.patch(API.ADMIN.POSTS.UPSERT_BUDGET(id), {
      credentials: true,
    });
  }

  static async upsertStar(id: string | number) {
    await ApiService.patch(API.ADMIN.POSTS.UPSERT_STAR(id), {
      credentials: true,
    });
  }

  static async upsertStatus(id: string | number, status: POST_STATUS_ENUM) {
    await ApiService.patch(API.ADMIN.POSTS.UPSERT_STATUS(id), {
      credentials: true,
      params: { status },
    });
  }

  static async upsertOwner(postId: string | number, ownerId: string | number) {
    const response = await ApiService.post(
      API.ADMIN.POSTS.UPSERT_OWNER(postId, ownerId),
      {
        credentials: true,
      },
    );

    return (await response.text()) as string;
  }

  static async upsertExtra(
    postId: string | number,
    body: Partial<PostType.Extra>,
  ) {
    const response = await ApiService.post(
      API.ADMIN.POSTS.EXTRA.UPSERT(postId),
      {
        credentials: true,
        body: JSON.stringify(body),
      },
    );

    return (await response.json()) as PostType.Extra;
  }

  static async upsertRate(
    postId: string | number,
    body: Partial<PostType.Rate>[],
  ) {
    const response = await ApiService.post(
      API.ADMIN.POSTS.RATE.UPSERT(postId),
      {
        credentials: true,
        body: JSON.stringify(body),
      },
    );

    return (await response.json()) as PostType.Extra;
  }

  static async upsertRateImages(id: string | number, body: FormData) {
    const response = await ApiService.post(
      API.ADMIN.POSTS.RATE.UPSERT_IMAGES(id),
      {
        credentials: true,
        body,
      },
    );

    return (await response.json()) as string[];
  }

  static async upsertMainImage(id: string | number, body: FormData) {
    const response = await ApiService.post(
      API.ADMIN.POSTS.UPSERT_MAIN_IMAGE(id),
      {
        credentials: true,
        body,
      },
    );

    return (await response.text()) as string;
  }

  static async deleteMainImage(id: string | number) {
    await ApiService.delete(API.ADMIN.POSTS.DELETE_MAIN_IMAGE(id), {
      credentials: true,
    });
  }

  static async upsertImages(postId: string | number, body: FormData) {
    const response = await ApiService.post(
      API.ADMIN.POSTS.UPSERT_IMAGES(postId),
      {
        credentials: true,
        body,
      },
    );

    return (await response.json()) as PostType.ImageSet[];
  }

  static async deleteImage(postId: string | number, imageId: string | number) {
    await ApiService.delete(API.ADMIN.POSTS.DELETE_IMAGE(postId, imageId), {
      credentials: true,
    });
  }

  static async upsertDocs(postId: string | number, body: FormData) {
    const response = await ApiService.post(
      API.ADMIN.POSTS.UPSERT_DOCS(postId),
      {
        credentials: true,
        body,
      },
    );

    return (await response.json()) as PostType.DocSet[];
  }

  static async deleteDoc(postId: string | number, docId: string | number) {
    await ApiService.delete(API.ADMIN.POSTS.DELETE_DOC(postId, docId), {
      credentials: true,
    });
  }

  static async upsertVideoLink(postId: string | number, video: string) {
    const response = await ApiService.post(
      API.ADMIN.POSTS.UPSERT_VIDEO_LINK(postId),
      {
        credentials: true,
        params: { video },
      },
    );

    return (await response.json()) as PostType.VideoSet;
  }

  static async upsertVideoFile(postId: string | number, body: FormData) {
    const response = await ApiService.post(
      API.ADMIN.POSTS.UPSERT_VIDEO_FILE(postId),
      {
        credentials: true,
        body,
      },
    );

    return (await response.json()) as PostType.VideoSet;
  }

  static async deleteVideo(id: string | number) {
    await ApiService.delete(API.ADMIN.POSTS.DELETE_VIDEO(id), {
      credentials: true,
    });
  }
}
