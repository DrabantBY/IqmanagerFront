import { StarIcon, ThumbUpIcon } from '@heroicons/react/solid';
import clsx from 'clsx';
import React from 'react';
interface Props {
  like?: boolean;
  stars: number;
}
const RatingContainer = ({ like = false, stars }: Props) => {
  const starsArray = Array(5).fill(0);
  return (
    <div className="flex gap-x-2">
      {like && (
        <div className="flex h-auto items-baseline justify-center">
          <ThumbUpIcon className="h-[14px] w-[14px]" />
        </div>
      )}
      {stars === 0 && (
        <div
          className={clsx(
            { 'text-iqGray': stars === 0 },
            'flex items-center gap-x-1',
          )}
        >
          <StarIcon fill="#cccccc" className="h-[14px] w-[14px] align-top" />
          <span className="md:text-base sm:text-[13px]">{stars}</span>
        </div>
      )}
      {stars > 0 &&
        starsArray.map((_, index) => (
          <StarIcon
            key={index}
            className={clsx(
              {
                'fill-iqGradientColor': index + 1 <= stars,
                'text-iqGray': !(index + 1 <= stars),
              },
              'h-[14px] w-[14px]',
            )}
          />
        ))}
    </div>
  );
};

export default RatingContainer;
