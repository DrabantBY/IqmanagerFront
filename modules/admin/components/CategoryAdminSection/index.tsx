import { useCategoryAdminState } from './useCategoryAdminState';
import {
  AddButton,
  AdminDialog,
  AdminTable,
  DeleteButton,
  EditButton,
  ImageButton,
} from '@admin/ui';

import { transformTableRowData } from '@admin/utils';
import { CATEGORY_COLS_DICTIONARY } from './categoryCols';
import { CategoryAdminForm } from './CategoryAdminForm';

export const CategoryAdminSection = () => {
  const { state, insertRow, upsertRow, deleteRow, upsertImage } =
    useCategoryAdminState();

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

      {state.length > 0 ? (
        <AdminTable
          headers={Object.values(CATEGORY_COLS_DICTIONARY)}
          rows={transformTableRowData(state, CATEGORY_COLS_DICTIONARY)}
          deleteImage={() => {}}
        >
          {(id: string | number) => {
            return (
              <>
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
