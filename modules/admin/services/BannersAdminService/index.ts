import type { AdminTypes } from '@admin/types';

import { BannersAdminApiService } from './BannersAdminApiService';

export class BannersAdminService {
  static loadList() {
    return BannersAdminApiService.fetchBanners();
  }

  static insertOne(body: Partial<AdminTypes.Banner>) {
    return BannersAdminApiService.insertBanner(body);
  }

  static upsertOne(id: string | number, body: Partial<AdminTypes.Banner>) {
    return BannersAdminApiService.upsertBanner(id, body);
  }

  static deleOne(id: string | number) {
    return BannersAdminApiService.deleteBanner(id);
  }

  static upsertImage(id: string | number, body: FormData) {
    return BannersAdminApiService.upsertImage(id, body);
  }

  static deleteImage(id: string | number) {
    return BannersAdminApiService.deleteImage(id);
  }
}
