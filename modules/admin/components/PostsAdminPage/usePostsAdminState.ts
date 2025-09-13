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

  const onPageChange = useCallback((e: MouseEvent | null, value: number) => {
    setPage(value);
  }, []);

  useEffect(() => {
    loadList(page);
  }, [page]);

  const upsertBlock = useCallback(
    async (id: string | number) => {
      try {
        await PostsAdminService.upsertBlock(id);

        setState((prevState) =>
          prevState.map((item) =>
            item.id === id ? { ...item, blocked: !item.blocked } : item,
          ),
        );

        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertError],
  );

  return {
    state,
    upsertBlock,
    pagination: {
      count,
      page,
      onPageChange,
      rowsPerPage: DEFAULT_QUANTITY,
    },
  };
};
