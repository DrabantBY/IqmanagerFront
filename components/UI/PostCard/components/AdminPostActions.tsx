import Button from "components/UI/Buttons/Button";
import { useOpenOrderUI } from "hooks/useOpenOrderUI";
import { useSelector } from "react-redux";
import { Post } from "store/Posts/postsSlice";
import { AppState } from "store/store";

const AdminPostActions = ({ post }: { post: Post }) => {
  const basket = useSelector((s: AppState) => s.header.data.basketIds);
  const openOrder = useOpenOrderUI();
  const inBasket = basket?.includes(post.id) ?? false;

  return (
    <>
      <Button
        style="FANCY"
        title={inBasket ? 'Добавлено' : 'Добавить в корзину заказчика'}
        disabled={inBasket}
        onClick={() => openOrder(post.id)} 
      />
    </>
  );
};

export default AdminPostActions;