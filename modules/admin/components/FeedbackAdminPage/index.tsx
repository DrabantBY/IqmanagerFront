import type { AdminFeedbackType } from './types';

import {
  AdminTable,
  AdminDialog,
  AddButton,
  EditButton,
  DeleteButton,
} from '@admin/ui';

import { FEEDBACK_HEADERS } from './const';
import { FeedbackAdminForm } from './components';
import { useFeedbackAdminState } from './hooks';

import Grid from '@mui/material/Grid';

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
        <AdminTable<AdminFeedbackType.Data>
          rows={FEEDBACK_HEADERS}
          list={state}
          pagination={pagination}
        >
          {(feedback) => (
            <>
              <Grid size={1}>
                <AdminDialog
                  title="Редактировать отзыв"
                  openBtn={(openDialog) => <EditButton onClick={openDialog} />}
                >
                  {(closeDialog) => (
                    <FeedbackAdminForm
                      submitLabel="Редактировать"
                      submitForm={upsertRow}
                      closeDialog={closeDialog}
                      initialValues={feedback}
                    />
                  )}
                </AdminDialog>
              </Grid>
              <Grid size={1}>
                <DeleteButton id={feedback.id} remove={deleteRow} />
              </Grid>
            </>
          )}
        </AdminTable>
      ) : null}
    </>
  );
};
