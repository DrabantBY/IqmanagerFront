// TRANSLATION DONE

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Category } from "../../../store/Categories/categoriesSlice";
import AspectImage from "../../UI/Images/AspectImage";
import useLocalStorage from "../../../hooks/useLocalStorage";
import fallbackBase64Img from "../../../utils/fallbackBase64Img";

interface Props {
  data: Category;
}
export const useLSLocation = () => {
  const [data, setData] = useLocalStorage<LocationType>("lsLocation", {
    country: "",
    region: "",
    city: "",
  });
  return [data, setData] as const;
};
export type LocationType = {
  country: string;
  region: string;
  city: string;
};

const CategoryCard = ({ data }: Props) => {
  const [userLocation, _] = useLSLocation();
  return (
    <Link
      href={
        data.itsEnd
          ? `/posts/${data.id}/0?sort=pu&country=${
              userLocation && userLocation.country
                ? userLocation.country
                : "Россия"
            }&region=${
              userLocation && userLocation.region
                ? userLocation.region
                : "Москва и Московская обл."
            }&city=${
              userLocation && userLocation.city ? userLocation.city : "Москва"
            }`
          : `/categories/${data.id}?category=${encodeURIComponent(
              encodeURIComponent(data.categoryNames)
            )}`
      }
    >
      <a className="group w-full h-auto cursor-pointer  lg:max-w-[264px] lg:justify-self-center relative flex flex-col items-center justify-start transition-all">
        <div className="relative w-full  min-h-[150px] h-auto rounded-lg ">
          <AspectImage style="overflow-hidden group-hover:shadow-md group-hover:transition-all group-hover:shadow-slate-100 rounded-3xl">
            <Image
              layout="fill"
              objectFit="contain"
              src={`${process.env.NEXT_PUBLIC_SERVER_BASE}/api/downloadImage?key=${data.image}`}
              alt="category intro"
              placeholder="blur"
              blurDataURL={fallbackBase64Img}
            />
          </AspectImage>
        </div>
        <div className="flex group-hover:text-orange-600 transition-colors w-full px-4 py-3 items-center">
          {data.categoryNames}
        </div>
      </a>
    </Link>
  );
};

export default CategoryCard;
