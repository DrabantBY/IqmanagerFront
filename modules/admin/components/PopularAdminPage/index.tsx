import type { AdminPopularType } from './types';

import { AdminTable, AddButton, EditButton, DeleteButton } from '@admin/ui';

import { POPULAR_HEADERS } from './const';
import { usePopularAdminState } from './hooks';
import { PopularAdminForm } from './components';

import Grid from '@mui/material/Grid';

export const PopularAdminPage = () => {
  const { state, insertRow, upsertRow, deleteRow } = usePopularAdminState();

  return (
    <>
      <PopularAdminForm
        title="Добавить пост в популярные"
        submitLabel="Добавить"
        submitForm={insertRow}
      >
        {(openDialog) => <AddButton onClick={openDialog} />}
      </PopularAdminForm>

      {state.length > 0 ? (
        <AdminTable<AdminPopularType.Data> rows={POPULAR_HEADERS} list={state}>
          {(post) => (
            <>
              <Grid size={1}>
                <PopularAdminForm
                  title="Редактировать популярность"
                  submitLabel="Редактировать"
                  submitForm={upsertRow}
                  initialValues={post}
                >
                  {(openDialog) => <EditButton onClick={openDialog} />}
                </PopularAdminForm>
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
