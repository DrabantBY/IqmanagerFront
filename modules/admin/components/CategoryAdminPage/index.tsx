import type { AdminCategoryType } from './types';

import {
  AddButton,
  AdminDialog,
  AdminTable,
  DeleteButton,
  EditButton,
  ImageButton,
  TreeButton,
} from '@admin/ui';

import { CATEGORY_HEADERS } from './const';
import { useCategoryAdminState } from './hooks';
import { CategoryAdminForm, CategoryAdminNav } from './components';

import Grid from '@mui/material/Grid';

export const CategoryAdminPage = () => {
  const {
    state,
    insertRow,
    upsertRow,
    deleteRow,
    upsertImage,
    list,
    loadList,
  } = useCategoryAdminState();

  return (
    <>
      <AdminDialog
        title="Добавить категорию"
        openBtn={(openDialog) => <AddButton onClick={openDialog} />}
      >
        {(closeDialog) => (
          <CategoryAdminForm
            submitLabel="Добавить"
            submitForm={insertRow}
            closeDialog={closeDialog}
          />
        )}
      </AdminDialog>

      <CategoryAdminNav list={list} callback={loadList} />

      {state.length > 0 ? (
        <AdminTable<AdminCategoryType.Data>
          rows={CATEGORY_HEADERS}
          list={state}
          deleteImage={() => {}}
        >
          {(category) => (
            <>
              <Grid size={1}>
                <TreeButton
                  disabled={category.itsEnd}
                  id={category.id}
                  open={loadList}
                />
              </Grid>
              <Grid size={1}>
                <ImageButton id={category.id} change={upsertImage} />
              </Grid>
              <Grid size={1}>
                <AdminDialog
                  title="Редактировать категорию"
                  openBtn={(openDialog) => <EditButton onClick={openDialog} />}
                >
                  {(closeDialog) => (
                    <CategoryAdminForm
                      submitLabel="Редактировать"
                      submitForm={(e) => upsertRow(e)}
                      closeDialog={closeDialog}
                      initialValues={category}
                    />
                  )}
                </AdminDialog>
              </Grid>
              <Grid size={1}>
                <DeleteButton id={category.id} remove={deleteRow} />
              </Grid>
            </>
          )}
        </AdminTable>
      ) : null}
    </>
  );
};
