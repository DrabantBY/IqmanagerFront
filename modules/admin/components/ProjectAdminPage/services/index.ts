import { ProjectAdminApiService } from '@admin/components/ProjectAdminPage/services/ProjectAdminApiService';

export class ProjectAdminService {
  static loadList() {
    return ProjectAdminApiService.fetchList();
  }

  static insertOne(body: FormData) {
    return ProjectAdminApiService.insertOne(body);
  }

  static upsertOne(id: string | number, body: FormData) {
    return ProjectAdminApiService.upsertOne(id, body);
  }

  static deleteOne(id: string | number) {
    return ProjectAdminApiService.deleteOne(id);
  }

  static deleteImage(id: string | number) {
    return ProjectAdminApiService.deleteImage(id);
  }

  static deleteMainImage(id: string | number) {
    return ProjectAdminApiService.deleteMainImage(id);
  }
}
