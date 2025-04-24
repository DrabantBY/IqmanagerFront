import Link from "next/link";
import { CardItem } from "../../../../UI/CardItem/CardItem";

const categories = [
  {
    title: 'Организация свадьбы',
    imageUrl: '/assets/redesigned/popularCategories/weddingMock.png',
  },
  {
    title: 'Детский праздник',
    imageUrl: '/assets/redesigned/popularCategories/childrenMock.png',
  },
  {
    title: 'Офисный корпоратив',
    imageUrl: '/assets/redesigned/popularCategories/officeMock.png',
  },
];

export const PopularCategoriesSection = () => {
  return (
    <section className="popularCategories__container font-interTight font-semibold flex flex-col gap-[25px] mt-[120px]">
      <h2 className="w-full text-[50px] font-bold text-iqBlueColor">Популярные категории</h2>
      <div className="flex gap-[13px] flex-wrap justify-between">
        {categories.map((cat, idx) => (
          <CardItem
            key={idx}
            title={cat.title}
            imageUrl={cat.imageUrl}
            className="w-[430px] h-[460px] rounded-iqL"
            imageClassName="w-[100%] h-[350px] roinded-iqL"
          />
          ))}
      </div>
      <Link
        href={'/categories'}
        className='ml-2 bg-iqBlueColor text-white w-[171px] h-[40px] flex justify-center items-center rounded-iqM text-[20px] font-medium'
          >
        смотреть все
      </Link>
    </section>
  );
};
