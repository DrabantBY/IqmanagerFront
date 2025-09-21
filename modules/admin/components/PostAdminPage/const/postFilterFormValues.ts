import type { AdminPostType } from '../types';

export const POST_FILTER_FORM_VALUE: Partial<AdminPostType.Filters> = {
  id: '',
  category: '',
  performer: '',
  phone: '',
  country: '',
  region: '',
  blocked: '',
  contract: '',
  status: '',
};
