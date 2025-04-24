import Link from "next/link";
import { CardItem } from "../../../../UI/CardItem/CardItem";

const stars = [
  {
    title: 'Имя Фамилия',
    imageUrl: '/assets/redesigned/popularStars/popularStarMock.png',
  },
  {
    title: 'Имя Фамилия',
    imageUrl: '/assets/redesigned/popularStars/popularStarMock.png',
  },
  {
    title: 'Имя',
    imageUrl: '/assets/redesigned/popularStars/popularStarMock.png',
    badge: 'открыты даты на март',
  },
  {
    title: 'Имя',
    imageUrl: '/assets/redesigned/popularStars/popularStarMock.png',
  },
];

export const PopularStarsSection = () => {
  return (
    <section className="popularCategories__container font-interTight font-medium flex flex-col gap-[25px] mt-[120px]">
      <h2 className="w-full text-[50px] font-bold text-iqBlueColor">Популярные звезды</h2>
      <div className="flex gap-[12px] flex-wrap justify-between">
        {stars.map((artist, idx) => (
          <CardItem
              key={idx}
              title={artist.title}
              imageUrl={artist.imageUrl}
              badge={artist.badge}
              className="w-[320px] h-[461px] flex flex-col justify-center items-center gap-[30px] rounded-iqM"
              imageClassName="w-[260px] h-[284px] rounded-iqM"
              layoutClassName="card-layout-center"
            />
            ))}
      </div>
      <Link
        href={'#'}
        className='ml-2 bg-iqBlueColor text-white w-[171px] h-[40px] flex justify-center items-center rounded-iqM text-[20px] font-medium'
          >
        смотреть все
      </Link>
    </section>
  );
};
