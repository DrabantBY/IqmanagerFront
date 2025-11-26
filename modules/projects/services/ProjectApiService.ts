import type { ProjectType } from '@projects/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class ProjectApiService {
  static async fetchList() {
    const response = await ApiService.get(API.CLIENT.PROJECT.LIST());
    return (await response.json()) as ProjectType.List;
  }

  static async fetchOne(id: number | string) {
    const response = await ApiService.get(API.CLIENT.PROJECT.ITEM(id));
    return (await response.json()) as ProjectType.Data;
  }
}
