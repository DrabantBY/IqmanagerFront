import type { AdminTypes } from '@admin/types';
import { useState, useEffect, useCallback, type FormEvent } from 'react';

import { TableData, TableActionDialog } from '@admin/components';
import { PopularAdminService } from '@admin/services';
import { transformTableRowData } from '@admin/utils';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import AddIcon from '@mui/icons-material/Add';

const PopularAdminSection = () => {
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

  return (
    <>
      <TableActionDialog
        openBtn={(openDialog) => (
          <IconButton color="primary" onClick={openDialog}>
            <AddIcon />
          </IconButton>
        )}
        btnTitle="Добавить"
        callback={addRow}
      />

      <Divider sx={{ my: 2 }} />

      {state.length > 0 ? (
        <TableData
          headers={Object.keys(state[0])}
          rows={transformTableRowData(state)}
          deleteAction={deleteRow}
          upsertAction={upsertRow}
        />
      ) : null}
    </>
  );
};

export default PopularAdminSection;
