import { BreadcrumbsApiService } from './BreadcrumbsApiService';

export class BreadcrumbsService {
  static fetchList(id: number | string) {
    return BreadcrumbsApiService.getList(id);
  }
}
