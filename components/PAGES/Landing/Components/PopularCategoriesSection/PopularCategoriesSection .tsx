import Link from 'next/link';
import { CardItem } from '../../../../UI/CardItem/CardItem';
import { CategoryFromApi, useGetPopularCategoriesQuery } from '../../../../../store/api/landingApi';
import { LoaderSmall } from '../../../../UI/Loaders/LoaderSmall';
import ErrorContainer from '../../../../UI/Errors/ErrorContainer';
import { EmojiSadIcon } from '@heroicons/react/outline';
import { CLIENT_SERVER_BASE } from '../../../../../consts/url';
import { useUserLocation } from '../../../../../hooks/useUserLocation';

export const PopularCategoriesSection = () => {
  const { data: categories, isLoading, isError } = useGetPopularCategoriesQuery();
  const CATEGORIES_TO_SHOW = 3;
  const location = useUserLocation();

  const buildCategoryHref = (category: CategoryFromApi) => {
    if (category.itsEnd) {
      return `/posts/${category.id}/0?order=${encodeURIComponent('price,asc')}&country=${encodeURIComponent(
        location.country
      )}&region=${encodeURIComponent(
        location.region
      )}&city=${encodeURIComponent(location.city)}`;
    } else {
      return `/categories/${category.id}?category=${encodeURIComponent(category.categoryNames)}`;
    }
  };

  return (
    <section className="popularCategories__container font-interTight font-semibold flex flex-col gap-[25px] mt-[120px]">
      <h2 className="w-full text-[50px] font-bold text-iqBlueColor">Популярные категории</h2>

      <div className="flex gap-[13px] flex-wrap justify-between">
        {isLoading && <LoaderSmall />}
        {isError && <ErrorContainer title={'Ошибка загрузки категорий'} icon={<EmojiSadIcon />} />}
        {!isLoading && !isError && categories?.slice(0, CATEGORIES_TO_SHOW).map((cat) => (
          <CardItem
            key={cat.id}
            title={cat.categoryNames}
            href={buildCategoryHref(cat)}
            imageUrl={cat.image ? `${CLIENT_SERVER_BASE}/api/downloadImage?key=${cat.image}` : '/assets/redesigned/popularCategories/weddingMock.png'}
            className="w-[400px] h-[460px] rounded-iqL"
            imageClassName="w-[100%] h-[350px] rounded-iqL"
          />
        ))}
      </div>

      <Link
        href={'/categories'}
        className="ml-2 bg-iqBlueColor text-white w-[171px] h-[40px] flex justify-center items-center rounded-iqM text-[20px] font-medium"
      >
        смотреть все
      </Link>
    </section>
  );
};
