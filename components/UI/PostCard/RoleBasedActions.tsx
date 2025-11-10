import { Post } from 'store/Posts/postsSlice';
import { useAppSelector } from 'store/store';
import AdminPostActions from './components/AdminPostActions';
import ClientPostActions from './components/ClientPostActions';
import { isAdminForBasketRole } from 'utils/isAdminForBasketRole';
import { selectUserRole } from '@common/redux';

export const RoleBasedActions = ({ post }: { post: Post }) => {
  const role = useAppSelector(selectUserRole);

  if (role === 'ROLE_USER') return <ClientPostActions post={post} />;
  if (isAdminForBasketRole(role)) return <AdminPostActions post={post} />;

  return (
    <p className="text textGradient text-center">
      Чтобы добавить в корзину, авторизуйтесь в качестве заказчика
    </p>
  );
};
