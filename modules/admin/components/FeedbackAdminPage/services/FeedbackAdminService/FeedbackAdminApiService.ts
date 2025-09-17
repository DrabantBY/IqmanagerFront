import type { AdminFeedbackType } from '../../types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class FeedbackAdminApiService {
  static async fetchFeedback(params: Partial<AdminFeedbackType.Filters>) {
    const response = await ApiService.get(API.ADMIN.FEEDBACK.LIST(), {
      credentials: true,
      params,
    });

    return (await response.json()) as AdminFeedbackType.FetchResponse;
  }

  static async insertFeedback(body: Partial<AdminFeedbackType.Data>) {
    const response = await ApiService.post(API.ADMIN.FEEDBACK.INSERT(), {
      credentials: true,
      body: JSON.stringify(body),
    });

    return (await response.json()) as AdminFeedbackType.Data;
  }

  static async upsertFeedback(body: Partial<AdminFeedbackType.Data>) {
    const response = await ApiService.put(API.ADMIN.FEEDBACK.UPSERT(), {
      credentials: true,
      body: JSON.stringify(body),
    });

    return (await response.json()) as AdminFeedbackType.Data;
  }

  static async deleteFeedback(id: string | number) {
    await ApiService.delete(API.ADMIN.FEEDBACK.DELETE(), {
      params: { feedbackId: `${id}` },
      credentials: true,
    });
  }
}
