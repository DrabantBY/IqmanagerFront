import type { AdminTypes } from '@admin/types';
import { FeedbackAdminApiService } from './FeedbackAdminApiService';

export class FeedbackAdminService {
  static getList() {
    return FeedbackAdminApiService.getFeedback();
  }

  static addOne(body: Partial<AdminTypes.Feedback>) {
    return FeedbackAdminApiService.addFeedback(body);
  }

  static upsertOne(body: Partial<AdminTypes.Feedback>) {
    return FeedbackAdminApiService.upsertFeedback(body);
  }

  static deleOne(id: string | number) {
    return FeedbackAdminApiService.deleteFeedback(id);
  }
}
