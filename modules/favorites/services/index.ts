import { FavoritesApiService } from './FavoritesApiService';

export class FavoritesService {
  static loadList(headers: { Cookie: string }) {
    return FavoritesApiService.fetchList(headers);
  }

  static loadOne(id: string | number) {
    return FavoritesApiService.fetchOne(id);
  }

  static insertOne(id: string | number) {
    return FavoritesApiService.insertOne(id);
  }

  static deleteList() {
    return FavoritesApiService.deleteList();
  }

  static deleteOne(id: string | number) {
    return FavoritesApiService.deleteOne(id);
  }
}
