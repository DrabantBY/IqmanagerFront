import type { AdminTypes } from '@admin/types';
import { useState, useEffect, useCallback, type FormEvent } from 'react';

import { TableData, TableActionDialog } from '@admin/components';
import { PopularAdminService } from '@admin/services';
import { transformTableRowData } from '@admin/utils';

import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

export const PopularAdminSection = () => {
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
        title="Добавить пост в популярные"
        openBtn={(openDialog) => (
          <Button
            size="small"
            variant="outlined"
            startIcon={<AddIcon />}
            onClick={openDialog}
          >
            Добавить
          </Button>
        )}
        btnTitle="Добавить"
        callback={addRow}
      />

      <Divider sx={{ my: 2 }} />

      {state.length > 0 ? (
        <TableData
          tableTitle="Популярные посты"
          headers={Object.keys(state[0])}
          rows={transformTableRowData(state)}
          hasActions
        >
          {(id: string | number) => {
            return (
              <>
                <TableActionDialog
                  title="Редактировать популярность"
                  openBtn={(openDialog) => (
                    <IconButton
                      aria-label="edit"
                      color="secondary"
                      onClick={openDialog}
                    >
                      <EditIcon />
                    </IconButton>
                  )}
                  btnTitle="Редактировать"
                  callback={upsertRow}
                  postId={id}
                />
                <IconButton
                  aria-label="delete"
                  color="error"
                  onClick={() => {
                    deleteRow(id);
                  }}
                >
                  <DeleteIcon />
                </IconButton>
              </>
            );
          }}
        </TableData>
      ) : null}
    </>
  );
};
