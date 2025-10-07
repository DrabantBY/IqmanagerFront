import type { AboutTypes } from '@about/types';
import { AboutApiService } from './AboutApiService';

export class AboutService {
  static insertForm(body: AboutTypes.RequestBody) {
    return AboutApiService.insertForm(body);
  }
}
