import Link from 'next/link';
import { CardItem } from '../../../../UI/CardItem/CardItem';
import { useGetPopularStarsQuery } from '../../../../../store/api/landingApi';
import { LoaderSmall } from '../../../../UI/Loaders/LoaderSmall';
import ErrorContainer from '../../../../UI/Errors/ErrorContainer';
import { EmojiSadIcon } from '@heroicons/react/outline';
import { CLIENT_SERVER_BASE } from '../../../../../consts/url';

export const PopularStarsSection = () => {
  const { data: stars, isLoading, isError } = useGetPopularStarsQuery();
  const STARS_TO_SHOW = 4;

  return (
    <section className="popularCategories__container font-interTight font-medium flex flex-col gap-[25px] mt-[120px]">
      <h2 className="w-full text-[50px] font-bold text-iqBlueColor">Популярные звезды</h2>
      <div className="flex gap-[12px] flex-wrap justify-between">
        {isLoading && <LoaderSmall />}
        {isError && <ErrorContainer title={'Ошибка загрузки звезд'} icon={<EmojiSadIcon />} />}
        {!isLoading && !isError && stars?.slice(0, STARS_TO_SHOW).map((artist) => (
          <CardItem
            key={artist.id}
            title={artist.name || artist.title}
            imageUrl={artist.image ? `${CLIENT_SERVER_BASE}/api/downloadImage?key=${artist.image}` : '/assets/redesigned/popularStars/popularStarMock.png'}
            href={`/post/${artist.id}`}
            badge={artist.lowPrice ? 'Лучшая цена!' : undefined}
            className="w-[300px] h-[461px] flex flex-col justify-center items-center gap-[30px] rounded-iqM"
            imageClassName="w-[260px] h-[284px] rounded-iqM"
            layoutClassName="card-layout-center"
          />
        ))}
      </div>
      <Link
        href={'/#'}
        className="ml-2 bg-iqBlueColor text-white w-[171px] h-[40px] flex justify-center items-center rounded-iqM text-[20px] font-medium"
      >
        смотреть все
      </Link>
    </section>
  );
};

