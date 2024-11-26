import { StarIcon, ThumbUpIcon } from "@heroicons/react/solid";
import React from "react";
interface Props {
  like: boolean;
  stars: number;
}
const RatingContainer = ({ like, stars }: Props) => {
  return (
    <>
      {like && (
        <div className=" flex h-auto items-baseline justify-center">
          <ThumbUpIcon className="h-6 w-6" />
        </div>
      )}
      {
        <div
          className={`flex ml-3 items-baseline justify-center ${
            stars === 0 ? "grayscale opacity-50" : ""
          }`}
        >
          <StarIcon className="h-6 w-6 translate-y-[5px]" />
          <span className="text-lg">{stars}</span>
        </div>
      }
    </>
  );
};

export default RatingContainer;
