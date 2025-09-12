import { CategoryAdminApiService } from './CategoryAdminApiService';
import { AdminTypes } from '@admin/types';

export class CategoryAdminService {
  static loadList(id: string | number) {
    return CategoryAdminApiService.fetchList(id);
  }

  static insertOne(body: Partial<AdminTypes.Category>) {
    return CategoryAdminApiService.insertOne(body);
  }

  static upsertOne(body: Partial<AdminTypes.Category>) {
    return CategoryAdminApiService.upsertOne(body);
  }

  static deleteOne(id: string | number) {
    return CategoryAdminApiService.deleteOne(id);
  }

  static upsertImage(id: string | number, body: FormData) {
    return CategoryAdminApiService.upsertImage(id, body);
  }
}
