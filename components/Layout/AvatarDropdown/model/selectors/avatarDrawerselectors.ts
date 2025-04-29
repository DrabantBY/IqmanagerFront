import { AppState } from '../../../../../store/store';
import { buildSelectors } from '../../../../../store/lib/buildSelectors/buildSelectors';

export const [useAvatarDrawerState] = buildSelectors(
  (state: AppState) => state.avatarDrawer,
);
