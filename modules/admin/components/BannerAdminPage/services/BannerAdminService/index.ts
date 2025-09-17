import type { AdminBannerType } from '../../types';

import { BannerAdminApiService } from './BannerAdminApiService';

export class BannerAdminService {
  static loadList() {
    return BannerAdminApiService.fetchBanners();
  }

  static insertOne(body: Partial<AdminBannerType.Data>) {
    return BannerAdminApiService.insertBanner(body);
  }

  static upsertOne(id: string | number, body: Partial<AdminBannerType.Data>) {
    return BannerAdminApiService.upsertBanner(id, body);
  }

  static deleOne(id: string | number) {
    return BannerAdminApiService.deleteBanner(id);
  }

  static upsertImage(id: string | number, body: FormData) {
    return BannerAdminApiService.upsertImage(id, body);
  }

  static deleteImage(id: string | number) {
    return BannerAdminApiService.deleteImage(id);
  }
}
