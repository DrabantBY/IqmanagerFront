import { Category } from '../../../store/Categories/categoriesSlice';
import Image from 'next/image';
import fallbackBase64Img from '../../../utils/fallbackBase64Img';
import Link from 'next/link';
import AspectImage from '../../UI/Images/AspectImage';
import { CLIENT_SERVER_BASE } from '../../../consts/url';

interface Props {
  data: Category;
  href: string;
}

export const SubcategoryCard = ({ data, href }: Props) => {
  return (
    <Link href={href}>
      <a
        href={href}
        className="relative w-full h-full rounded-iqXS pt-[4px] pb-4 px-[4px] bg-white flex group hover:bg-iqPurple cursor-pointer items-center justify-between flex-col gap-y-6 transition-colors duration-200"
      >
        <AspectImage style="w-full rounded-iqXS aspect-[143/124]">
          <Image
            id="SubcategoryImage"
            src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${data.image}`}
            alt="subcategory intro"
            placeholder="blur"
            layout="fill"
            objectFit="cover"
            blurDataURL={fallbackBase64Img}
            className="rounded-iqXS"
          />
        </AspectImage>
        <div className="w-full flex items-center justify-center boldText text-center group-hover:textGradient transition-colors duration-200">
          {data.categoryNames}
        </div>
      </a>
    </Link>
  );
};
