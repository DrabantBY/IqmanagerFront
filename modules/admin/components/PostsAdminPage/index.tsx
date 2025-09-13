import {
  AdminTable,
  AdminDialog,
  EditButton,
  DeleteButton,
  LockButton,
} from '@admin/ui';

import { transformTableRowData } from '@admin/utils';

import { POSTS_COLS_DICTIONARY } from './postsCols';

import { usePostsAdminState } from './usePostsAdminState';

export const PostsAdminPage = () => {
  const { state, upsertBlock, pagination } = usePostsAdminState();

  return (
    <>
      {state.length > 0 ? (
        <AdminTable
          headers={Object.values(POSTS_COLS_DICTIONARY)}
          rows={transformTableRowData(state, POSTS_COLS_DICTIONARY)}
          pagination={pagination}
        >
          {(id: string | number) => {
            return (
              <>
                {/*<AdminDialog*/}
                {/*  title="Редактировать отзыв"*/}
                {/*  openBtn={(openDialog) => <EditButton onClick={openDialog} />}*/}
                {/*>*/}
                {/*  {(closeDialog) => (*/}
                {/*    <FeedbackAdminForm*/}
                {/*      submitLabel="Редактировать"*/}
                {/*      submitForm={upsertRow}*/}
                {/*      closeDialog={closeDialog}*/}
                {/*      initialValues={state.find((item) => item.id === id)}*/}
                {/*    />*/}
                {/*  )}*/}
                {/*</AdminDialog>*/}
                {/*<DeleteButton*/}
                {/*  onClick={() => {*/}
                {/*    deleteRow(id);*/}
                {/*  }}*/}
                {/*/>*/}

                <LockButton
                  blocked={state.find((item) => item.id === id)?.blocked}
                  onClick={() => {
                    upsertBlock(id);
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
