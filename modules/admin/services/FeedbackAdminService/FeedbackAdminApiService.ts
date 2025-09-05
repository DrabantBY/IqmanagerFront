import type { AdminTypes } from '@admin/types';
import { ADMIN_SERVER_BASE } from 'consts/url';

export class FeedbackAdminApiService {
  static #baseUrl = `${ADMIN_SERVER_BASE}/api/feedback`;

  static async getFeedback() {
    const response = await fetch(this.#baseUrl, {
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });
    return (await response.json()) as AdminTypes.Feedback[];
  }

  static async addFeedback(body: Partial<AdminTypes.Feedback>) {
    const response = await fetch(this.#baseUrl, {
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      method: 'POST',
      body: JSON.stringify(body),
    });
    return (await response.json()) as AdminTypes.Feedback;
  }

  static async upsertFeedback(body: Partial<AdminTypes.Feedback>) {
    const response = await fetch(this.#baseUrl, {
      headers: {
        'Content-Type': 'application/json',
      },
      method: 'PUT',
      credentials: 'include',
      body: JSON.stringify(body),
    });

    return (await response.json()) as AdminTypes.Feedback;
  }

  static async deleteFeedback(id: string | number) {
    await fetch(`${this.#baseUrl}?feedbackId=${id}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      method: 'DELETE',
    });
  }
}
