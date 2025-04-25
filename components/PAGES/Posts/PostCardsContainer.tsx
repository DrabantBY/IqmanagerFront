// TRANSLATION DONE
import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { Drawer } from '../../UI/Drawer';
import { CardContentDataInterface } from '../../UI/PostCard/components/CardContent';
import PreviewCard from '../../UI/PostCard/PreviewCard';
import { getOrderDrawerChildren } from './model/libs/getOrderDrawerChildren';
import { useOrderDrawerState } from './model/selectors/orderDrawerSelectors';
import { useOrderDrawerActions } from './model/slice/orderDrawerSlice';
import { PostsState } from './SearchPageContainer';

interface Props {
  posts: PostsState;
  categoryId?: number;
}

const PostCardsContainer = ({ posts, categoryId }: Props) => {
  const dispatch = useDispatch();

  const { isOpen, children: drawerChildrenContent } = useOrderDrawerState();
  const { setIsOrderDrawerOpen } = useOrderDrawerActions();

  const toggleGlobalDrawer = useCallback(
    (isOpen: boolean) => {
      dispatch(setIsOrderDrawerOpen(isOpen));
    },
    [dispatch, setIsOrderDrawerOpen],
  );

  return (
    <div
      id="post-cards-container"
      className="flex flex-col self-stretch lg:gap-y-[24px] md:gap-y-[18px] sm:gap-y-5"
    >
      {posts?.postsList?.map((post) => {
        const data: CardContentDataInterface = {
          currency: post.currency,
          id: post.id,
          like: post.like,
          name: post.name,
          title: post.title,
          address: post.address ?? '',
          price: post.price,
          stars: post.stars,
          zipImage: post.image ?? '',
          paymentType: post.paymentType,
          star: post?.star,
          lowPrice: post?.lowPrice,
        };
        return (
          <PreviewCard
            categoryId={categoryId}
            key={`post-${data.id}-${data.price}`}
            parentData={data}
          />
        );
      })}
      <Drawer
        isOpen={isOpen}
        directions={['bottom']}
        toggleGlobalDrawer={toggleGlobalDrawer}
        classNameBox="bg-white p-[10px]"
      >
        {drawerChildrenContent && getOrderDrawerChildren(drawerChildrenContent)}
      </Drawer>
    </div>
  );
};

export default PostCardsContainer;
