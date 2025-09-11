import {
  AdminTable,
  AdminDialog,
  AddButton,
  EditButton,
  DeleteButton,
} from '@admin/ui';

import { transformTableRowData } from '@admin/utils';

import { PopularAdminForm } from './PopularAdminForm';
import { usePopularAdminState } from './usePopularAdminState';
import { POPULAR_COLS_DICTIONARY } from './popularCols';

export const PopularAdminSection = () => {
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
        <AdminTable
          headers={Object.values(POPULAR_COLS_DICTIONARY)}
          rows={transformTableRowData(state, POPULAR_COLS_DICTIONARY)}
          deleteImage={() => {}}
        >
          {(id: string | number) => {
            return (
              <>
                <AdminDialog
                  title="Редактировать популярность"
                  openBtn={(openDialog) => <EditButton onClick={openDialog} />}
                >
                  {(closeDialog) => (
                    <PopularAdminForm
                      submitLabel="Редактировать"
                      submitForm={upsertRow}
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
