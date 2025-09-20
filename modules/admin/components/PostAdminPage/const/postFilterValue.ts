import type { AdminPostType } from '../types';
import { DEFAULT_PAGE, DEFAULT_QUANTITY } from '@common/const';

export const POST_FILTER_VALUE: AdminPostType.Filters = {
  id: '',
  category: '',
  performer: '',
  phone: '',
  country: '',
  region: '',
  blocked: '',
  contract: '',
  status: '',
  page: `${DEFAULT_PAGE}`,
  size: `${DEFAULT_QUANTITY}`,
};
