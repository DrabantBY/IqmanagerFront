import { useCategoryAdminState } from './useCategoryAdminState';
import {
  AddButton,
  AdminDialog,
  AdminTable,
  DeleteButton,
  EditButton,
  ImageButton,
  TreeButton,
  NavBtn,
} from '@admin/ui';

import { transformTableRowData } from '@admin/utils';

import { CATEGORY_COLS_DICTIONARY } from './categoryCols';
import { CategoryAdminForm } from './CategoryAdminForm';

export const CategoryAdminSection = () => {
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

      <NavBtn list={list} callback={loadList} />

      {state.length > 0 ? (
        <AdminTable
          headers={Object.values(CATEGORY_COLS_DICTIONARY)}
          rows={transformTableRowData(state, CATEGORY_COLS_DICTIONARY)}
          deleteImage={() => {}}
        >
          {(id: string | number) => {
            return (
              <>
                <TreeButton
                  disabled={state.some((item) => item.id === id && item.itsEnd)}
                  onClick={() => {
                    loadList(id);
                  }}
                />

                <ImageButton
                  onChange={(e) => {
                    upsertImage(e, id);
                  }}
                />

                <AdminDialog
                  title="Редактировать категорию"
                  openBtn={(openDialog) => <EditButton onClick={openDialog} />}
                >
                  {(closeDialog) => (
                    <CategoryAdminForm
                      submitLabel="Редактировать"
                      submitForm={(e) => {
                        upsertRow(e);
                      }}
                      closeDialog={closeDialog}
                      initialValues={state.find((item) => item.id === id)}
                    />
                  )}
                </AdminDialog>

                <DeleteButton
                  onClick={() => {
                    deleteRow(id);
                  }}
                />
              </>
            );
          }}
        </AdminTable>
      ) : null}
    </>
  );
};
