import type { BitrixType } from '@common/types';

import { BitrixApiService } from './BitrixApiService';

export class BitrixService {
  static insertLead(body: BitrixType.Body) {
    return BitrixApiService.insertLead(body);
  }
}
