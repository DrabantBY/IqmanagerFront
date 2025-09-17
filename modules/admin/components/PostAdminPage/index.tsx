import type { AdminPostType } from './types';

import {
  AdminTable,
  AdminDialog,
  EditButton,
  LikeButton,
  LockButton,
  ImageButton,
  StarButton,
  PercentButton,
} from '@admin/ui';

import { POST_HEADERS } from './const';
import { usePostAdminState } from './hooks';
import {
  PostAdminDocList,
  PostAdminFilterForm,
  PostAdminImgList,
  PostAdminVideoForm,
  PostAdminStatusMenu,
} from './components';

import Grid from '@mui/material/Grid';

export const PostAdminPage = () => {
  const {
    state,
    upsertBlock,
    upsertLike,
    upsertBudget,
    upsertStar,
    upsertStatus,
    upsertMainImage,
    deleteMainImage,
    upsertImages,
    deleteImage,
    upsertDocs,
    deleteDoc,
    upsertVideo,
    deleteVideo,
    submitForm,
    resetForm,
    pagination,
  } = usePostAdminState();

  return (
    <>
      <PostAdminFilterForm onSubmit={submitForm} onReset={resetForm} />

      {state.length > 0 ? (
        <AdminTable<AdminPostType.Data>
          rows={POST_HEADERS}
          list={state}
          pagination={pagination}
          deleteImage={deleteMainImage}
        >
          {(post) => (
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
              <Grid size={1}>
                <ImageButton id={post.id} change={upsertMainImage} />
              </Grid>
              <Grid size={1}>
                <PostAdminImgList
                  postId={post.id}
                  list={post.imagesSet}
                  action={upsertImages}
                  remove={deleteImage}
                />
              </Grid>
              <Grid size={1}>
                <PostAdminDocList
                  postId={post.id}
                  list={post.pdfSet}
                  action={upsertDocs}
                  remove={deleteDoc}
                />
              </Grid>
              <Grid size={1}>
                <PostAdminVideoForm
                  postId={post.id}
                  list={post.videoSet}
                  action={upsertVideo}
                  remove={deleteVideo}
                />
              </Grid>

              <Grid size={1}>
                <PostAdminStatusMenu
                  postId={post.id}
                  defaultValue={post.status}
                  action={upsertStatus}
                />
              </Grid>
              <Grid size={1}>
                <LikeButton
                  like={post.likeIq}
                  id={post.id}
                  change={upsertLike}
                />
              </Grid>
              <Grid size={1}>
                <PercentButton
                  lowPrice={post.lowPrice}
                  id={post.id}
                  change={upsertBudget}
                />
              </Grid>
              <Grid size={1}>
                <StarButton star={post.star} id={post.id} change={upsertStar} />
              </Grid>
              <Grid size={1}>
                <LockButton
                  blocked={post.blocked}
                  id={post.id}
                  change={upsertBlock}
                />
              </Grid>
            </>
          )}
        </AdminTable>
      ) : null}
    </>
  );
};
