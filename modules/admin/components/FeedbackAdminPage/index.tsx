import {
  AdminTable,
  AdminDialog,
  AddButton,
  EditButton,
  DeleteButton,
} from '@admin/ui';

import { transformTableRowData } from '@admin/utils';

import { FEEDBACK_COLS_DICTIONARY } from './feedbackCols';
import { FeedbackAdminForm } from './FeedbackAdminForm';
import { useFeedbackAdminState } from './useFeedbackAdminState';

export const FeedbackAdminPage = () => {
  const { state, insertRow, upsertRow, deleteRow, pagination } =
    useFeedbackAdminState();

  return (
    <>
      <AdminDialog
        title="Добавить отзыв"
        openBtn={(openDialog) => <AddButton onClick={openDialog} />}
      >
        {(closeDialog) => (
          <FeedbackAdminForm
            submitLabel="Добавить"
            submitForm={insertRow}
            closeDialog={closeDialog}
          />
        )}
      </AdminDialog>

      {state.length > 0 ? (
        <AdminTable
          headers={Object.values(FEEDBACK_COLS_DICTIONARY)}
          rows={transformTableRowData(state, FEEDBACK_COLS_DICTIONARY)}
          pagination={pagination}
        >
          {(id: string | number) => {
            return (
              <>
                <AdminDialog
                  title="Редактировать отзыв"
                  openBtn={(openDialog) => <EditButton onClick={openDialog} />}
                >
                  {(closeDialog) => (
                    <FeedbackAdminForm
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
