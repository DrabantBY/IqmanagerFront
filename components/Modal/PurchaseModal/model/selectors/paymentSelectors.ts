import { buildSelectors } from '../../../../../store/lib/buildSelectors/buildSelectors';
import { AppState } from '../../../../../store/store';

export const [usePaymentNotificationFields] = buildSelectors(
  (state: AppState) => state.payment,
);
