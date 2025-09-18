import { TemplateAdminApiService } from './TemplateAdminApiService';

export class TemplateAdminService {
  static loadList() {
    return TemplateAdminApiService.fetchList();
  }

  static loadSublist(id: string | number) {
    return TemplateAdminApiService.fetchSublist(id);
  }
}
