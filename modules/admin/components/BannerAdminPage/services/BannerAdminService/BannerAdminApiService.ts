import type { AdminBannerType } from '../../types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class BannerAdminApiService {
  static async fetchBanners() {
    const response = await ApiService.get(API.ADMIN.BANNERS.LIST(), {
      credentials: true,
    });

    return (await response.json()) as AdminBannerType.Data[];
  }

  static async insertBanner(body: Partial<AdminBannerType.Data>) {
    const response = await ApiService.post(API.ADMIN.BANNERS.INSERT(), {
      credentials: true,
      body: JSON.stringify(body),
    });

    return (await response.json()) as AdminBannerType.Data;
  }

  static async upsertBanner(
    id: string | number,
    body: Partial<AdminBannerType.Data>,
  ) {
    const response = await ApiService.put(API.ADMIN.BANNERS.UPSERT(id), {
      credentials: true,
      body: JSON.stringify(body),
    });

    return (await response.json()) as AdminBannerType.Data;
  }

  static async deleteBanner(id: string | number) {
    await ApiService.delete(API.ADMIN.BANNERS.DELETE(id), {
      credentials: true,
    });
  }

  static async upsertImage(id: string | number, body: FormData) {
    const response = await ApiService.post(API.ADMIN.BANNERS.UPSERT_IMG(id), {
      credentials: true,
      body,
    });

    return (await response.text()) as string;
  }

  static async deleteImage(id: string | number) {
    await ApiService.delete(API.ADMIN.BANNERS.DELETE_IMG(id), {
      credentials: true,
    });
  }
}
