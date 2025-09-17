import type { AdminPopularType } from './types';

import {
  AdminTable,
  AdminDialog,
  AddButton,
  EditButton,
  DeleteButton,
} from '@admin/ui';

import { POPULAR_HEADERS } from './const';
import { usePopularAdminState } from './hooks';
import { PopularAdminForm } from './components';

import Grid from '@mui/material/Grid';

export const PopularAdminPage = () => {
  const { state, insertRow, upsertRow, deleteRow } = usePopularAdminState();

  return (
    <>
      <AdminDialog
        title="Добавить пост в популярные"
        openBtn={(openDialog) => <AddButton onClick={openDialog} />}
      >
        {(closeDialog) => (
          <PopularAdminForm
            submitLabel="Добавить"
            submitForm={insertRow}
            closeDialog={closeDialog}
          />
        )}
      </AdminDialog>

      {state.length > 0 ? (
        <AdminTable<AdminPopularType.Data> rows={POPULAR_HEADERS} list={state}>
          {(post) => (
            <>
              <Grid size={1}>
                <AdminDialog
                  title="Редактировать популярность"
                  openBtn={(openDialog) => <EditButton onClick={openDialog} />}
                >
                  {(closeDialog) => (
                    <PopularAdminForm
                      submitLabel="Редактировать"
                      submitForm={upsertRow}
                      closeDialog={closeDialog}
                      initialValues={post}
                    />
                  )}
                </AdminDialog>
              </Grid>
              <Grid size={1}>
                <DeleteButton id={post.id} remove={deleteRow} />
              </Grid>
            </>
          )}
        </AdminTable>
      ) : null}
    </>
  );
};
