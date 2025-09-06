import type { AdminTypes } from '@admin/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class FeedbackAdminApiService {
  static async fetchFeedback() {
    const response = await ApiService.get(API.ADMIN.FEEDBACK.LIST(), {
      credentials: true,
    });

    return (await response.json()) as AdminTypes.Feedback[];
  }

  static async insertFeedback(body: Partial<AdminTypes.Feedback>) {
    const response = await ApiService.post(API.ADMIN.FEEDBACK.INSERT(), {
      credentials: true,
      body: JSON.stringify(body),
    });

    return (await response.json()) as AdminTypes.Feedback;
  }

  static async upsertFeedback(body: Partial<AdminTypes.Feedback>) {
    const response = await ApiService.put(API.ADMIN.FEEDBACK.UPSERT(), {
      credentials: true,
      body: JSON.stringify(body),
    });

    return (await response.json()) as AdminTypes.Feedback;
  }

  static async deleteFeedback(id: string | number) {
    const params = { feedbackId: `${id}` };

    await ApiService.delete(API.ADMIN.FEEDBACK.DELETE(), {
      params,
      credentials: true,
    });
  }
}
