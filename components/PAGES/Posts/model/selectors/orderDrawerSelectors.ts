import { buildSelectors } from '../../../../../store/lib/buildSelectors/buildSelectors';
import { AppState } from '../../../../../store/store';

export const [useOrderDrawerState] = buildSelectors(
  (state: AppState) => state.orderDrawer,
);
