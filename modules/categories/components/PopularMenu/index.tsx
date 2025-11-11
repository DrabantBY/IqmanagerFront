import { CategoryList } from '@common/components';
import { selectMenu } from '@common/redux';

import { useAppSelector } from 'store/store';

export const PopularMenu = () => {
  const menu = useAppSelector(selectMenu);

  return <CategoryList list={menu} hasPopular />;
};
