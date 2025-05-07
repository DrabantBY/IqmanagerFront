import { FC } from 'react';
import { Post } from '../../../../../../../store/Posts/postsSlice';
import Button from '../../../../../../UI/Buttons/Button';
import CardContent from '../../../../../../UI/PostCard/components/CardContent';
import { ActionsVariant } from '../../model/types/post';

interface PostsListProps {
  posts: Post[];
  isOpenNewPostModal: boolean;
  onClick: (id: number, variant: ActionsVariant) => () => void;
}

export const PostsList: FC<PostsListProps> = ({
  posts,
  isOpenNewPostModal,
  onClick,
}) => {
  return (
    <>
      {!isOpenNewPostModal && posts?.length > 0 && (
        <div className="animate-fadein flex flex-col gap-y-4 w-full">
          <h2 className="subtitle font-bold">Мои объявления:</h2>
          {posts &&
            posts.length > 0 &&
            posts.map((post) => (
              <CardContent
                key={post.id}
                categoryId={1}
                data={{
                  ...post,
                  zipImage: post.image ?? '',
                  address: post.address ?? '',
                }}
                controlBtn={
                  <>
                    <Button
                      style="TRANSPARENT"
                      title="Удалить"
                      onClick={onClick(post.id, 'delete')}
                      overwriteBtnStyle="text-sm w-fit px-[24px] py-[8px]"
                    />
                    <Button
                      type="button"
                      style="FANCY"
                      onClick={onClick(post.id, 'edit')}
                      title="Редактировать"
                    />
                    <Button
                      type="button"
                      style="FANCY"
                      onClick={onClick(
                        post.id,
                        `${post.status === 'HIDDEN' ? 'publish' : 'hide'}`,
                      )}
                      title={
                        post.status === 'HIDDEN'
                          ? 'Опубликовать'
                          : 'Снять с публикации'
                      }
                      disabled={post.status === 'ON_MODERATION'}
                    />
                  </>
                }
              />
            ))}
        </div>
      )}
    </>
  );
};
