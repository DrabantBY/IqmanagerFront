// TRANSLATION DONE
import { CardContentDataInterface } from "../../UI/PostCard/CardContent";
import PreviewCard from "../../UI/PostCard/PreviewCard";
import { PostsState } from "./SearchPageContainer";

interface Props {
  posts: PostsState;
  categoryId?: number;
}

const PostCardsContainer = ({ posts, categoryId }: Props) => {
  return (
    <div
      id="post-cards-container"
      className={
        "mt-6 md:mt-0 grid w-full h-auto gap-y-8 sm:gap-x-5 md:gap-x-8 lg:gap-y-12 lg:gap-x-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      }
    >
      {posts.postsList.map((post) => {
        const data: CardContentDataInterface = {
          currency: post.currency,
          id: post.id,
          like: post.like,
          name: post.name,
          price: post.price,
          stars: post.stars,
          zipImage: post.image,
        };
        return (
          <PreviewCard
            categoryId={categoryId}
            key={`post-${data.id}-${data.price}`}
            parentData={data}
          />
        );
      })}
    </div>
  );
};

export default PostCardsContainer;
