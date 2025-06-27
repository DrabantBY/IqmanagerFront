import Button from "components/UI/Buttons/Button";
import { Like } from "components/UI/Like/Like";
import { useOpenOrderUI } from "hooks/useOpenOrderUI";
import { useLikeButton } from "hooks/userActions/useLikeButton";
import { useSelector } from "react-redux";
import { Post } from "store/Posts/postsSlice";
import { AppState } from "store/store";

const ClientPostActions = ({ post }: { post: Post }) => {
  const basket = useSelector((s: AppState) => s.header.data.basketIds);
  const openOrder = useOpenOrderUI();
  const inBasket = basket.includes(post.id);
  const { handleLikeClick } = useLikeButton();
  const userRole = useSelector((state: AppState) => state.header.data.role);
  const favoritesIds = useSelector(
    (state: AppState) => state.header.data.favoritesIds,
  );
  const isUserClient = userRole === 'ROLE_USER';
  const postInFavorites = isUserClient
                          ? favoritesIds.includes(post.id)
                          : false;
  return (
    <>
      <Button
        style="FANCY"
        title={inBasket ? 'Добавлено' : 'В корзину'}
        disabled={inBasket}
        onClick={() => openOrder(post.id)} 
      />
      <Like
        postInFavorites={postInFavorites}
        handleLikeClick={handleLikeClick}
        id={post.id}
      />
    </>
  );
};

export default ClientPostActions;
