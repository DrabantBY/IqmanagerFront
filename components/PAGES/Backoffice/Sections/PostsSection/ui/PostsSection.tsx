import { NewPostForm } from '../../../../../NewPostForm/ui/NewPostForm';
import {
  useDeletePostMutation,
  useGetMyPostsQuery,
  useSwitchToHiddenPostMutation,
} from '../api/backofficeMyPosts';
import Button from '../../../../../UI/Buttons/Button';
import { useState } from 'react';
import { DeletePostForm } from '../../../../../NewPostForm/ui/DeletePostForm';
import { addNotification } from '../../../../../../store/Notifications/notificationsSlice';
import { useDispatch } from 'react-redux';
import { TogglePublishStatusPostForm } from '../../../../../NewPostForm/ui/TogglePublishPostForm';
import Pagination from '../../../../../UI/Pagination/Pagination';
import { LoaderSmall } from '../../../../../UI/Loaders/LoaderSmall';
import { PostsList } from './PostsList/PostsList';
import { ActionsVariant } from '../model/types/post';
import ErrorContainer from '../../../../../UI/Errors/ErrorContainer';
import { useAppDispatch } from '../../../../../../store/store';

const PostsSection = () => {
  const [currentPostId, setCurrentPostId] = useState<number | null>(null);
  const [action, setAction] = useState<ActionsVariant>('create');

  const [isOpenNewPostModal, setIsOpenNewPostModal] = useState(false);
  const [deletePost, { isLoading: deleteLoading }] = useDeletePostMutation();
  const [togglePublishPost, { isLoading: switchingLoading }] =
    useSwitchToHiddenPostMutation();

  const dispatch = useAppDispatch();
  const [currentPage, setCurrentPage] = useState(0);
  const [postsPerPage, _] = useState(10);
  const {
    data,
    isLoading,
    error,
    refetch: refetchPosts,
  } = useGetMyPostsQuery({ page: currentPage, size: postsPerPage });

  const posts = data?.posts ?? [];
  const totalPosts = data?.size  ?? 0;

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const onClick = (id: number | null, variant: ActionsVariant) => () => {
    setCurrentPostId(id);
    setIsOpenNewPostModal(true);
    setAction(variant);
  };

  const onSuccess = () => {
    refetchPosts();
    setIsOpenNewPostModal(false);
  };

  const onAcceptDelete = () => {
    if (currentPostId == null) return; 
    deletePost(currentPostId)
      .unwrap()
      .then(() => {
        dispatch(
          addNotification({ message: 'Объявление удалено', styles: 'SUCCESS' }),
        );
        onSuccess();
      });

    setIsOpenNewPostModal(false);
  };
  const onAcceptToggle = () => {
    if (currentPostId == null) return; 
    togglePublishPost(currentPostId)
      .unwrap()
      .then(() => {
        if (action === 'hide') {
          dispatch(
            addNotification({
              message: 'Объявление снято с публикации',
              styles: 'SUCCESS',
            }),
          );
        } else {
          dispatch(
            addNotification({
              message: 'Объявление опубликовано',
              styles: 'SUCCESS',
            }),
          );
        }
        onSuccess();
      });
    setIsOpenNewPostModal(false);
  };

  const onCancelAction = () => {
    setIsOpenNewPostModal(false);
  };

  if (deleteLoading || switchingLoading || isLoading) {
    return <LoaderSmall />;
  }

  if (error) {
    return <ErrorContainer title="Произошла ошибка при загрузке объявлений" />;
  }
  return (
    <div className="w-full py-4 animate-fadein">
      <Button
        type="button"
        style="FANCY"
        title="Добавить объявление"
        onClick={onClick(null, 'create')}
        className="mb-12"
      />
      <br />
      {posts.length > 0 && !isOpenNewPostModal ? (
        <>
          <PostsList
            posts={posts}
            isOpenNewPostModal={isOpenNewPostModal}
            onClick={onClick}
          />
          {totalPosts > postsPerPage && (
            <Pagination
              currentPage={currentPage}
              totalSize={totalPosts}
              elemsPerPage={postsPerPage}
              handlePageChange={handlePageChange}
            />
          )}
        </>
      ) : (
        !isOpenNewPostModal && (
          <p className="animate-fadein boldText text-center mx-auto mt-10">
            Пока еще нет объявлений
          </p>
        )
      )}

      {isOpenNewPostModal && action === 'delete' && (
        <DeletePostForm onAccept={onAcceptDelete} onCancel={onCancelAction} />
      )}

      {isOpenNewPostModal && (action === 'hide' || action === 'publish') && (
        <TogglePublishStatusPostForm
          onAccept={onAcceptToggle}
          onCancel={onCancelAction}
          action={action}
        />
      )}

      {isOpenNewPostModal &&
        action !== 'delete' &&
        action !== 'hide' &&
        action !== 'publish' && (
          <NewPostForm
            onSuccess={onSuccess}
            action={action}
            postId={currentPostId ?? undefined}
          />
        )}
    </div>
  );
};

export default PostsSection;
