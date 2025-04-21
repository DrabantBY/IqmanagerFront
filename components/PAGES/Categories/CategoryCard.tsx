// TRANSLATION DONE
import React from 'react';

import { Category } from '../../../store/Categories/categoriesSlice';
import useLocalStorage from '../../../hooks/useLocalStorage';
import { useRouter } from 'next/router';
import { MainCategoryCard } from './MainCategoryCard';
import { SubcategoryCard } from './SubcategoryCard';

interface Props {
  data: Category;
}
export const useLSLocation = () => {
  const [data, setData] = useLocalStorage<LocationType>('lsLocation', {
    country: '',
    region: '',
    city: '',
  });
  return [data, setData] as const;
};
export interface LocationType {
  country: string;
  region: string;
  city: string;
}

const CategoryCard = ({ data }: Props) => {
  const [userLocation] = useLSLocation();
  const { pathname } = useRouter();

  const endCategoryCardHref = `/posts/${data.id}/0?order=${encodeURIComponent('price,asc')}&country=${encodeURIComponent(
    userLocation && userLocation.country ? userLocation.country : 'Россия',
  )}&region=${encodeURIComponent(
    userLocation && userLocation.region
      ? userLocation.region
      : 'Москва и Московская обл.',
  )}&city=${encodeURIComponent(
    userLocation && userLocation.city ? userLocation.city : 'Москва',
  )}`;

  const cardHref = `/categories/${data.id}?category=${encodeURIComponent(
    encodeURIComponent(data.categoryNames),
  )}`;
  if (pathname === '/categories') {
    return (
      <MainCategoryCard
        data={data}
        href={data.itsEnd ? endCategoryCardHref : cardHref}
      />
    );
  }
  return (
    <SubcategoryCard
      data={data}
      href={data.itsEnd ? endCategoryCardHref : cardHref}
    />
  );
};

export default CategoryCard;
