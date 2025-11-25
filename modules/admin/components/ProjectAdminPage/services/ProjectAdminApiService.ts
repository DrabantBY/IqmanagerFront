import type { CommonType } from '@common/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class ProjectAdminApiService {
  static async fetchList() {
    const response = await ApiService.get(API.ADMIN.PROJECT.LIST(), {
      credentials: true,
    });

    return (await response.json()) as CommonType.Project[];
  }

  static async insertOne(body: FormData) {
    const response = await ApiService.post(API.ADMIN.PROJECT.INSERT_ONE(), {
      body,
      credentials: true,
    });

    return (await response.json()) as CommonType.Project;
  }

  static async upsertOne(id: string | number, body: FormData) {
    const response = await ApiService.put(API.ADMIN.PROJECT.UPSERT_ONE(id), {
      body,
      credentials: true,
    });

    return (await response.json()) as CommonType.Project;
  }

  static async deleteOne(id: string | number) {
    await ApiService.delete(API.ADMIN.PROJECT.DELETE_ONE(id), {
      credentials: true,
    });
  }

  static async deleteImage(id: string | number) {
    await ApiService.delete(API.ADMIN.PROJECT.DELETE_IMAGE(id), {
      credentials: true,
    });
  }

  static async deleteMainImage(id: string | number) {
    await ApiService.delete(API.ADMIN.PROJECT.DELETE_MAIN_IMAGE(id), {
      credentials: true,
    });
  }
}
