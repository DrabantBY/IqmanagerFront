import Link from 'next/link';
import { CardItem } from '../../../../UI/CardItem/CardItem';
import { useGetPopularStarsQuery } from '../../../../../store/api/landingApi';
import { LoaderSmall } from '../../../../UI/Loaders/LoaderSmall';
import ErrorContainer from '../../../../UI/Errors/ErrorContainer';
import { ChevronRightIcon, EmojiSadIcon } from '@heroicons/react/outline';
import { CLIENT_SERVER_BASE } from '../../../../../consts/url';
import { useDeviceDetect } from 'hooks/useDeviceDetect';

export const PopularStarsSection = () => {
  const { data: stars, isLoading, isError } = useGetPopularStarsQuery();
  const isMobile = useDeviceDetect();
  const STARS_TO_SHOW = isMobile ? 3 : 4;

  return (
    <section className="popularCategories__container font-interTight font-medium flex flex-col gap-[25px] mt-[40px] md:mt-[120px]">
      <div className="flex items-center justify-center md:justify-start gap-[15px]">
        <h2 className="inline-block text-[30px] md:text-[50px] font-bold text-iqBlueColor leading-none w-auto">
          Популярные звезды
        </h2>

        <Link
          href="/categories"
          className="md:hidden w-[30px] h-[30px] flex items-center justify-center text-iqBlueColor"
          aria-label="Смотреть все"
        >
          <ChevronRightIcon className="w-auto h-[30px] font-bold" />
        </Link>
      </div>
      <div className="flex flex-col md:flex-row gap-[30px] md:gap-[12px] flex-wrap justify-between items-center">
        {isLoading && <LoaderSmall />}
        {isError && (
          <ErrorContainer
            title={'Ошибка загрузки звезд'}
            icon={<EmojiSadIcon />}
          />
        )}
        {!isLoading &&
          !isError &&
          stars
            ?.slice(0, STARS_TO_SHOW)
            .map((artist) => (
              <CardItem
                key={artist.id}
                title={artist.name || artist.title}
                imageUrl={
                  artist.image
                    ? `${CLIENT_SERVER_BASE}/api/downloadImage?key=${artist.image}`
                    : '/assets/redesigned/popularStars/popularStarMock.png'
                }
                href={`/post/${artist.id}`}
                badge={artist.lowPrice ? 'Лучшая цена!' : undefined}
                className="w-[257px] h-auto md:w-[300px] md:h-[461px] flex flex-col justify-center items-center gap-[30px] rounded-iqM"
                imageClassName="w-[206px] md:w-[260px] h-[224px] md:h-[284px] rounded-iqM mt-[30px]"
                layoutClassName="card-layout-center"
              />
            ))}
      </div>
      <Link
        href={'/#'}
        className="hidden md:flex bg-iqBlueColor hover:bg-iqLightBlueColor transition-colors duration-300 text-white w-[171px] h-[40px] flex justify-center items-center rounded-iqM text-[20px] font-medium"
      >
        смотреть все
      </Link>
    </section>
  );
};
