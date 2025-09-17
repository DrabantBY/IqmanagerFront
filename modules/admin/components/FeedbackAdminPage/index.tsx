import type { AdminFeedbackType } from './types';

import { AdminTable, AddButton, EditButton, DeleteButton } from '@admin/ui';

import { FEEDBACK_HEADERS } from './const';
import { FeedbackAdminForm } from './components';
import { useFeedbackAdminState } from './hooks';

import Grid from '@mui/material/Grid';

export const FeedbackAdminPage = () => {
  const { state, insertRow, upsertRow, deleteRow, pagination } =
    useFeedbackAdminState();

  return (
    <>
      <FeedbackAdminForm
        title="Добавить отзыв"
        submitLabel="Добавить"
        submitForm={insertRow}
      >
        {(openDialog) => <AddButton onClick={openDialog} />}
      </FeedbackAdminForm>

      {state.length > 0 ? (
        <AdminTable<AdminFeedbackType.Data>
          rows={FEEDBACK_HEADERS}
          list={state}
          pagination={pagination}
        >
          {(feedback) => (
            <>
              <Grid size={1}>
                <FeedbackAdminForm
                  title="Редактировать отзыв"
                  submitLabel="Редактировать"
                  submitForm={upsertRow}
                  initialValues={feedback}
                >
                  {(openDialog) => <EditButton onClick={openDialog} />}
                </FeedbackAdminForm>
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
