import type { AdminTypes } from '@admin/types';
import { ADMIN_SERVER_BASE } from 'consts/url';

export class BannersAdminApiService {
  static async getAllBanners() {
    const response = await fetch(`${ADMIN_SERVER_BASE}/api/getAllBanners`, {
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });
    return (await response.json()) as AdminTypes.Banner[];
  }

  static async addBanner(body: Partial<AdminTypes.Banner>) {
    const response = await fetch(`${ADMIN_SERVER_BASE}/api/addBanner`, {
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      method: 'POST',
      body: JSON.stringify(body),
    });
    return (await response.json()) as AdminTypes.Banner;
  }

  static async upsertBanner(
    id: string | number,
    body: Partial<AdminTypes.Banner>,
  ) {
    const response = await fetch(
      `${ADMIN_SERVER_BASE}/api/updateBanner/${id}`,
      {
        headers: {
          'Content-Type': 'application/json',
        },
        method: 'PUT',
        credentials: 'include',
        body: JSON.stringify(body),
      },
    );

    return (await response.json()) as AdminTypes.Banner;
  }

  static async deleteBanner(id: string | number) {
    await fetch(`${ADMIN_SERVER_BASE}/api/deleteBanner/${id}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      method: 'DELETE',
    });
  }

  static async addImage(id: string | number, body: FormData) {
    await fetch(`${ADMIN_SERVER_BASE}/api/addImageToBanner/${id}`, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      method: 'POST',
      credentials: 'include',
      body,
    });
  }

  static async deleteImage(id: string | number) {
    await fetch(`${ADMIN_SERVER_BASE}/api/deleteImageFromBanner/${id}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      method: 'DELETE',
      credentials: 'include',
    });
  }
}
