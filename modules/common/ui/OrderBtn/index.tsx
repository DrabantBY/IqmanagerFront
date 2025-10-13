import type { MouseEvent } from 'react';
import { memo } from 'react';

import { useAppDispatch } from 'store/store';
import { toggleModalOn } from 'store/Modal/modalSlice';
import { setEventId } from 'store/SelectedEvent/selectedEventSlice';

type OrderBtnProps = {
  postId: number | string;
  className: string;
  label: string;
};

export const OrderBtn = memo(({ className, label, postId }: OrderBtnProps) => {
  const dispatch = useAppDispatch();

  const openForm = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    dispatch(setEventId({ data: Number(postId) }));
    dispatch(toggleModalOn('ORDER'));
  };

  return (
    <button type="button" className={className} onClick={openForm}>
      {label}
    </button>
  );
});
