import type { BreadcrumbsType } from '@common/types';
import { parseBreadcrumbs } from '@common/utils';
import { CLIENT_SERVER_BASE } from 'consts/url';

export class BreadcrumbsApiService {
  static async fetchBreadcrumbs(
    id: number | string,
  ): Promise<BreadcrumbsType.Data> {
    const response = await fetch(`${CLIENT_SERVER_BASE}/api/history/${id}`);

    const data = (await response.json()) as BreadcrumbsType.Item[];
    return parseBreadcrumbs(data);
  }
}
