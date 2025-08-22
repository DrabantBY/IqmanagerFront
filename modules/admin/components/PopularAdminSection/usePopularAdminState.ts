import type { AdminTypes } from '@admin/types';
import type { FormEvent } from 'react';

import { useCallback, useEffect, useState } from 'react';
import { PopularAdminService } from '@admin/services';

export const usePopularAdminState = () => {
  const [state, setState] = useState<AdminTypes.PopularPost[]>([]);

  useEffect(() => {
    PopularAdminService.getList().then(setState).catch(console.error);
  }, []);

  const deleteRow = useCallback(async (rowId: string | number) => {
    await PopularAdminService.deleOne(rowId);
    setState((prevState) => prevState.filter(({ id }) => id !== rowId));
  }, []);

  const upsertRow = useCallback(async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    await PopularAdminService.upsertOne(
      Object.fromEntries(formData.entries()) as AdminTypes.PopularPostBody,
    );
  }, []);

  const addRow = useCallback(async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const row = await PopularAdminService.addOne(
      Object.fromEntries(formData.entries()) as AdminTypes.PopularPostBody,
    );

    setState((prevState) => [row, ...prevState]);
  }, []);

  return { state, addRow, upsertRow, deleteRow };
};
