import { Category } from '../../../store/Categories/categoriesSlice';
import clsx from 'clsx';
import Image from 'next/image';
import AspectImage from '../../UI/Images/AspectImage';
import fallbackBase64Img from '../../../utils/fallbackBase64Img';
import Link from 'next/link';
import { CLIENT_SERVER_BASE } from '../../../consts/url';

interface Props {
  data: Category;
  href: string;
}

export const MainCategoryCard = ({ data, href }: Props) => {
  return (
    <Link href={href} className="flex group cursor-pointer items-center justify-center transition-all">
        <div   
           className={clsx(
            'relative w-[156px] h-[136px]',
            "bg-[url('/assets/redesigned/categories/Vector.svg')] bg-center bg-contain bg-no-repeat"
          )}>
          <Image
            src="/assets/redesigned/categories/envelopBody.svg"
            alt="category envelop"
            objectFit="contain"
            layout="fill"
            style={{ zIndex: 1 }}
            objectPosition="bottom"
            className="fill-white group-hover:fill-iqPurple hover:fill-iqPurple  transition-colors duration-200"
          />
          <AspectImage
            id="Aspect_Wrapper"
            style="absolute top-[-10%] left-[50%] translate-x-[-35%] w-[110px] h-[110px]"
          >
            <Image
              id="CATEGORY_IMAGE"
              src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${data.image}`}
              alt="category intro"
              placeholder="blur"
              width={110}
              height={101}
              blurDataURL={fallbackBase64Img}
            />
          </AspectImage>
          <div className="w-full flex items-center justify-center text-base font-bold text-iqPurple absolute top-[70%] left-0 translate-y-[-50%] z-10 text-center group-hover:textGradient transition-colors duration-200">
            {data.categoryNames}
          </div>
        </div>
    </Link>
  );
};
