import type { AdminTypes } from '@admin/types';
import { BannersAdminApiService } from './BannersAdminApiService';

export class BannersAdminService {
  static getList() {
    return BannersAdminApiService.getAllBanners();
  }

  static addOne(body: Partial<AdminTypes.Banner>) {
    return BannersAdminApiService.addBanner(body);
  }

  static upsertOne(id: string | number, body: Partial<AdminTypes.Banner>) {
    return BannersAdminApiService.upsertBanner(id, body);
  }

  static deleOne(id: string | number) {
    return BannersAdminApiService.deleteBanner(id);
  }
}
