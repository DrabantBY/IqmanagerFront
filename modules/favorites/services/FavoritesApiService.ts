import type { FavoriteType } from '@favorites/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class FavoritesApiService {
  static async fetchList(headers: { Cookie: string }) {
    const response = await ApiService.get(API.CLIENT.FAVORITES(), { headers });
    return (await response.json()) as FavoriteType.Data[];
  }

  static async fetchOne(id: string | number) {
    const response = await ApiService.get(API.CLIENT.FAVORITES(id), {
      credentials: true,
    });
    return (await response.json()) as FavoriteType.Data[];
  }

  static async insertOne(id: string | number) {
    const response = await ApiService.post(API.CLIENT.FAVORITES(id), {
      credentials: true,
    });
    return (await response.json()) as FavoriteType.Data;
  }

  static async deleteList() {
    await ApiService.delete(API.CLIENT.FAVORITES(), {
      credentials: true,
    });
  }

  static async deleteOne(id: string | number) {
    await ApiService.delete(API.CLIENT.FAVORITES(id), {
      credentials: true,
    });
  }
}
