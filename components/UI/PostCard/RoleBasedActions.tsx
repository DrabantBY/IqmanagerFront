import { useSelector } from "react-redux";
import { Post } from "store/Posts/postsSlice";
import { AppState } from "store/store";
import AdminPostActions from "./components/AdminPostActions";
import ClientPostActions from "./components/ClientPostActions";
import { isAdminForBasketRole } from "utils/isAdminForBasketRole";

export const RoleBasedActions = ({ post }: { post: Post }) => {
  const role = useSelector((s: AppState) => s.header.data.role);

  if (role === 'ROLE_USER') return <ClientPostActions post={post} />;
  if (isAdminForBasketRole(role))   return <AdminPostActions  post={post} />;

  return (
    <p className="text textGradient text-center">
      Чтобы добавить в корзину, авторизуйтесь в качестве заказчика
    </p>
  );
};
