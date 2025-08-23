import type { HomeTypes } from '@home/types';

import { CLIENT_SERVER_BASE } from 'consts/url';

export class HomeApiService {
  static async getPopularCategories() {
    const response = await fetch(`${CLIENT_SERVER_BASE}/api/pop`);
    return (await response.json()) as HomeTypes.PopularCategory[];
  }

  static async getPopularStars() {
    const response = await fetch(`${CLIENT_SERVER_BASE}/api/stars`);
    return (await response.json()) as HomeTypes.PopularStar[];
  }

  static async getBanners() {
    const response = await fetch(`${CLIENT_SERVER_BASE}/api/getAllBanners`);
    return (await response.json()) as HomeTypes.Banner[];
  }
}
