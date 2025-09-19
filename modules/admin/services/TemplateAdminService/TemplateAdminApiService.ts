import type { AdminTemplateType } from '@admin/types';
import { API } from '@common/const';
import { ApiService } from '@common/services';

export class TemplateAdminApiService {
  static async fetchList() {
    const response = await ApiService.get(API.ADMIN.TEMPLATES.LIST(), {
      credentials: true,
    });
    return (await response.json()) as AdminTemplateType.Data[];
  }

  static async fetchSublist(id: string | number) {
    const response = await ApiService.get(API.ADMIN.TEMPLATES.SUBLIST(id), {
      credentials: true,
    });

    return (await response.json()) as AdminTemplateType.Data[][];
  }
}
