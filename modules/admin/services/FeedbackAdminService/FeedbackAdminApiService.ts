import type { AdminTypes } from '@admin/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class FeedbackAdminApiService {
  static async fetchFeedback(params: Partial<AdminTypes.FeedbackFilter>) {
    const response = await ApiService.get(API.ADMIN.FEEDBACK.LIST(), {
      credentials: true,
      params,
    });

    return (await response.json()) as {
      feedbacks: AdminTypes.Feedback[];
      total: number;
    };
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
    await ApiService.delete(API.ADMIN.FEEDBACK.DELETE(), {
      params: { feedbackId: `${id}` },
      credentials: true,
    });
  }
}
