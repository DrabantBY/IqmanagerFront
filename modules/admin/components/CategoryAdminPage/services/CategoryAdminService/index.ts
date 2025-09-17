import type { AdminCategoryType } from '../../types';
import { CategoryAdminApiService } from './CategoryAdminApiService';

export class CategoryAdminService {
  static loadList(id: string | number) {
    return CategoryAdminApiService.fetchList(id);
  }

  static insertOne(body: Partial<AdminCategoryType.Data>) {
    return CategoryAdminApiService.insertOne(body);
  }

  static upsertOne(body: Partial<AdminCategoryType.Data>) {
    return CategoryAdminApiService.upsertOne(body);
  }

  static deleteOne(id: string | number) {
    return CategoryAdminApiService.deleteOne(id);
  }

  static upsertImage(id: string | number, body: FormData) {
    return CategoryAdminApiService.upsertImage(id, body);
  }
}
