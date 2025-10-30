import type { AdminPostType } from './types';

import {
  AdminTable,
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
  PostAdminOwnerForm,
  PostAdminEditForm,
  PostAdminSideInfoForm,
  PostAdminExtraForm,
} from './components';

import Grid from '@mui/material/Grid';

export const PostAdminPage = () => {
  const {
    state,
    upsertPartProps,
    upsertBlock,
    upsertLike,
    upsertBudget,
    upsertStar,
    upsertStatus,
    upsertOwner,
    upsertMainImage,
    deleteMainImage,
    upsertImages,
    deleteImage,
    upsertDocs,
    deleteDoc,
    upsertVideoLink,
    upsertVideoFile,
    deleteVideo,
    upsertExtra,
    upsertRate,
    submitFilter,
    resetFilter,
    pagination,
  } = usePostAdminState();

  return (
    <>
      <PostAdminFilterForm onSubmit={submitFilter} onReset={resetFilter} />

      {state.length > 0 ? (
        <AdminTable<AdminPostType.Data>
          rows={POST_HEADERS}
          list={state}
          pagination={pagination}
          deleteImage={deleteMainImage}
        >
          {(post) => (
            <>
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
                  linkAction={upsertVideoLink}
                  fileAction={upsertVideoFile}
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
                <PostAdminOwnerForm
                  postId={post.id}
                  performer={post.performer}
                  action={upsertOwner}
                />
              </Grid>

              <Grid size={1}>
                <PostAdminEditForm postId={post.id} action={upsertPartProps} />
              </Grid>

              <Grid size={1}>
                <PostAdminSideInfoForm postId={post.id} />
              </Grid>

              <Grid size={1}>
                <PostAdminExtraForm
                  postId={post.id}
                  extraList={post.extra}
                  submitExtraForm={upsertExtra}
                  submitRateForm={upsertRate}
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
