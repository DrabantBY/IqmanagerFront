import { CalendarStatusEnum } from '../../../../Modal/OrderModal/Forms/TimeSelectionForm/TimeSelectionForm';

export interface NewEventDataPost {
  status: CalendarStatusEnum;
  changePrice: number;
  beginDate: string;
  endDate: string;
  postId: number;
}
