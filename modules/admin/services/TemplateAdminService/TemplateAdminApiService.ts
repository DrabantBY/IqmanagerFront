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

  static async fetchSublist(templateId: string | number) {
    const response = await ApiService.get(API.ADMIN.TEMPLATES.SUBLIST(), {
      credentials: true,
      params: { templateId: `${templateId}` },
    });

    return (await response.json()) as AdminTemplateType.Data[][];
  }
}
