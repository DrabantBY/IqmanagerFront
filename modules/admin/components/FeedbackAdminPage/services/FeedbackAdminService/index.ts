import type { AdminFeedbackType } from '../../types';
import { FeedbackAdminApiService } from './FeedbackAdminApiService';

export class FeedbackAdminService {
  static loadList(params: Partial<AdminFeedbackType.Filters>) {
    return FeedbackAdminApiService.fetchFeedback(params);
  }

  static insertOne(body: Partial<AdminFeedbackType.Data>) {
    return FeedbackAdminApiService.insertFeedback(body);
  }

  static upsertOne(body: Partial<AdminFeedbackType.Data>) {
    return FeedbackAdminApiService.upsertFeedback(body);
  }

  static deleteOne(id: string | number) {
    return FeedbackAdminApiService.deleteFeedback(id);
  }
}
