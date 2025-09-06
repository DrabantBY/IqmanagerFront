import type { AdminTypes } from '@admin/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class BannersAdminApiService {
  static async fetchBanners() {
    const response = await ApiService.get(API.ADMIN.BANNERS.LIST(), {
      credentials: true,
    });

    return (await response.json()) as AdminTypes.Banner[];
  }

  static async insertBanner(body: Partial<AdminTypes.Banner>) {
    const response = await ApiService.post(API.ADMIN.BANNERS.INSERT(), {
      credentials: true,
      body: JSON.stringify(body),
    });

    return (await response.json()) as AdminTypes.Banner;
  }

  static async upsertBanner(
    id: string | number,
    body: Partial<AdminTypes.Banner>,
  ) {
    const response = await ApiService.put(API.ADMIN.BANNERS.UPSERT(id), {
      credentials: true,
      body: JSON.stringify(body),
    });

    return (await response.json()) as AdminTypes.Banner;
  }

  static async deleteBanner(id: string | number) {
    await ApiService.delete(API.ADMIN.BANNERS.DELETE(id), {
      credentials: true,
    });
  }

  static async upsertImage(id: string | number, body: FormData) {
    await ApiService.post(API.ADMIN.BANNERS.UPSERT_IMG(id), {
      credentials: true,
      body,
    });
  }

  static async deleteImage(id: string | number) {
    await ApiService.delete(API.ADMIN.BANNERS.DELETE_IMG(id), {
      credentials: true,
    });
  }
}
