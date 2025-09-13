import type { AdminTypes } from '@admin/types';
import type { ChangeEvent, FormEvent, MouseEvent } from 'react';

import { useCallback, useEffect, useState } from 'react';
import { ALERT_MESSAGES, DEFAULT_PAGE, DEFAULT_QUANTITY } from '@common/const';
import { useShowAlert } from '@common/hooks';

import { PostsAdminService } from '@admin/services';

export const usePostsAdminState = () => {
  const [state, setState] = useState<AdminTypes.Post[]>([]);
  const [page, setPage] = useState<number>(DEFAULT_PAGE);
  const [count, setTotal] = useState<number>(0);
  const { showAlertSuccess, showAlertError } = useShowAlert();

  const loadList = useCallback(
    async (page: number, quantity: number = DEFAULT_QUANTITY) => {
      try {
        const { post, size } = await PostsAdminService.loadList(page, quantity);
        setState(post);
        setTotal(size);
      } catch {
        showAlertError(ALERT_MESSAGES.FETCH_ERROR);
      }
    },
    [showAlertError],
  );

  useEffect(() => {
    loadList(page);
  }, [page]);

  const onPageChange = useCallback((e: MouseEvent | null, value: number) => {
    setPage(value);
  }, []);

  return {
    state,
    pagination: {
      count,
      page,
      onPageChange,
      rowsPerPage: DEFAULT_QUANTITY,
    },
  };
};
