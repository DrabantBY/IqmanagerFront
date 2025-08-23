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

  static addImage(id: string | number, body: FormData) {
    return BannersAdminApiService.addImage(id, body);
  }

  static deleteImage(id: string | number) {
    return BannersAdminApiService.deleteImage(id);
  }
}
