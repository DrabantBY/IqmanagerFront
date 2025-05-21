import { useEffect } from 'react';
import { useAppDispatch } from 'store/store';
import { useNewPostFields } from '../selectors/newPostSelectors';
import { fetchPostById } from 'store/Posts/postByIdSlice';
import { useNewPostActions } from '../slice/newPostSlice';
import { LocalesEnum } from 'components/Modal/LanguageAndLocation/LanguageSelection';


type ActionType = 'create' | 'edit';

/**
 * Управляет состоянием формы поста в зависимости от действия (создание/редактирование).
 * @param action 'create' | 'edit'
 * @param postId ID поста, если action === 'edit'
 * @returns текущие поля формы
 */
export function usePostFormState(action: ActionType, postId?: number) {
  const dispatch = useAppDispatch();
  const fields = useNewPostFields();
  const { clearForm } = useNewPostActions();

  useEffect(() => {
    if (action === 'edit' && postId) {
      dispatch(fetchPostById(postId, LocalesEnum.ru));
    } else if (action === 'create') {
      dispatch(clearForm());
    }
  }, [action, postId, dispatch, clearForm]);

  return fields;
}
