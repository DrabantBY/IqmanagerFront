import { buildSelectors } from '../../../../store/lib/buildSelectors/buildSelectors';

export const [useNewPostFields] = buildSelectors((state) => state.newPostForm);
export const [useExtraPostFields] = buildSelectors(
  (state) => state.extraPostForm,
);
