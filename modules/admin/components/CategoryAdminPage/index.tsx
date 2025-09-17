import type { AdminCategoryType } from './types';

import {
  AddButton,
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
      <CategoryAdminForm
        title="Добавить категорию"
        submitLabel="Добавить"
        submitForm={insertRow}
      >
        {(openDialog) => <AddButton onClick={openDialog} />}
      </CategoryAdminForm>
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
                <CategoryAdminForm
                  title="Редактировать категорию"
                  submitLabel="Редактировать"
                  submitForm={upsertRow}
                  initialValues={category}
                >
                  {(openDialog) => <EditButton onClick={openDialog} />}
                </CategoryAdminForm>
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
