import type { AdminTypes } from '@admin/types';
import type { FormEvent } from 'react';

import { useCallback, useEffect, useState } from 'react';
import { BannersAdminService, PopularAdminService } from '@admin/services';

export const useBannerAdminState = () => {
  const [state, setState] = useState<AdminTypes.Banner[]>([]);

  useEffect(() => {
    BannersAdminService.getList().then(setState).catch(console.error);
  }, []);

  const addRow = useCallback(async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const body = Object.fromEntries(
      formData.entries(),
    ) as unknown as Partial<AdminTypes.Banner>;

    body.bannerVisible = !!body.bannerVisible;
    body.linkPresence = !!body.linkPresence;

    const row = await BannersAdminService.addOne(body);

    setState((prevState) => [row, ...prevState]);
  }, []);

  const upsertRow = useCallback(
    async (e: FormEvent<HTMLFormElement>, id: string | number) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);

      const body = Object.fromEntries(
        formData.entries(),
      ) as unknown as Partial<AdminTypes.Banner>;

      body.bannerVisible = !!body.bannerVisible;
      body.linkPresence = !!body.linkPresence;

      const row = await BannersAdminService.upsertOne(id, body);

      setState((prevState) =>
        prevState.map((item) => (item.id === row.id ? row : item)),
      );
    },
    [],
  );

  const deleteRow = useCallback(async (rowId: string | number) => {
    await BannersAdminService.deleOne(rowId);
    setState((prevState) => prevState.filter(({ id }) => id !== rowId));
  }, []);

  return { state, addRow, upsertRow, deleteRow };
};
