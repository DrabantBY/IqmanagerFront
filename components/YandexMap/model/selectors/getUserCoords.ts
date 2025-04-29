import { buildSelectors } from '../../../../store/lib/buildSelectors/buildSelectors';
import { AppState } from '../../../../store/store';

export const [useUserCoords] = buildSelectors(
  (state: AppState) => state.geolocationSlice,
);
