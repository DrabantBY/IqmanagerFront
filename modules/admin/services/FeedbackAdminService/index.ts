import type { AdminTypes } from '@admin/types';
import { FeedbackAdminApiService } from './FeedbackAdminApiService';

export class FeedbackAdminService {
  static loadList(params: Partial<AdminTypes.FeedbackFilter>) {
    return FeedbackAdminApiService.fetchFeedback(params);
  }

  static insertOne(body: Partial<AdminTypes.Feedback>) {
    return FeedbackAdminApiService.insertFeedback(body);
  }

  static upsertOne(body: Partial<AdminTypes.Feedback>) {
    return FeedbackAdminApiService.upsertFeedback(body);
  }

  static deleteOne(id: string | number) {
    return FeedbackAdminApiService.deleteFeedback(id);
  }
}
