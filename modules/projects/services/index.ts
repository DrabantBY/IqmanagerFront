import { ProjectApiService } from './ProjectApiService';

export class ProjectService {
  static loadList() {
    return ProjectApiService.fetchList();
  }

  static loadOne(id: string | number) {
    return ProjectApiService.fetchOne(id);
  }
}
