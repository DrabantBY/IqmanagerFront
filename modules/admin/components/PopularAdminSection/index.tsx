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

export const PopularAdminSection = () => {
  const { state, addRow, upsertRow, deleteRow } = usePopularAdminState();

  return (
    <>
      <AdminDialog
        title="Добавить пост в популярные"
        openBtn={(openDialog) => <AddButton onClick={openDialog} />}
      >
        {(closeDialog) => (
          <PopularAdminForm
            submitLabel="Добавить"
            submitForm={addRow}
            closeDialog={closeDialog}
          />
        )}
      </AdminDialog>

      {state.length > 0 ? (
        <AdminTable
          tableTitle="Популярные посты"
          headers={Object.keys(state[0])}
          rows={transformTableRowData(state)}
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
                      postId={id}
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
