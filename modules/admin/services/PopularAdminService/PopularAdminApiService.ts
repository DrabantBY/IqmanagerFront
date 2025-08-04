import type { AdminTypes } from '@admin/types';
import { ADMIN_SERVER_BASE } from 'consts/url';

export class PopularAdminApiService {
  static #baseUrl = `${ADMIN_SERVER_BASE}/api/customPopular`;

  static async getPosts() {
    const response = await fetch(this.#baseUrl, {
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });
    return (await response.json()) as AdminTypes.PopularPost[];
  }

  static async addPost(body: AdminTypes.PopularPostBody) {
    const response = await fetch(this.#baseUrl, {
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      method: 'POST',
      body: JSON.stringify(body),
    });
    return (await response.json()) as AdminTypes.PopularPost;
  }

  static async upsertPost(body: AdminTypes.PopularPostBody) {
    await fetch(this.#baseUrl, {
      headers: {
        'Content-Type': 'application/json',
      },
      method: 'PUT',
      credentials: 'include',
      body: JSON.stringify(body),
    });
  }

  static async deletePost(id: string | number) {
    await fetch(`${this.#baseUrl}/${id}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      method: 'DELETE',
    });
  }
}
