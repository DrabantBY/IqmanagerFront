import { StarIcon } from '@heroicons/react/solid';
import clsx from 'clsx';
import { useTranslation } from 'next-i18next';
import { useState } from 'react';

interface Props {
  setMinStars: React.Dispatch<React.SetStateAction<number>>;
  minStars: number;
}

const RatingSection = ({ minStars, setMinStars }: Props) => {
  const [hoveredStar, setHoveredStar] = useState(0);
  const { t } = useTranslation('postspage');

  return (
    <div className="flex py-2 px-6 gap-x-2 items-center w-full bg-white rounded-iqM min-h-[60px] max-w-[241px]">
      <div className="xl:text-lg md:text-base sm:text-[13px] font-bold text-iqPurple">
        {t('rating')}
        <span className="ml-[2px] xl:text-lg md:text-base sm:text-[13px] font-bold text-iqPurple">
          {t('from')}:
        </span>
      </div>
      <div className="flex items-center">
        {Array.from(Array(5)).map((item, index) => (
          <div
            key={`ratingStar-selection-${index}`}
            className="cursor-pointer hover:scale-110 transition-transform"
            onMouseEnter={() => {
              setHoveredStar(index + 1);
            }}
            onMouseLeave={() => {
              setHoveredStar(0);
            }}
            onClick={() => {
              if (minStars !== index + 1) {
                setMinStars(index + 1);
              } else {
                setMinStars(0);
              }
            }}
          >
            <StarIcon
              className={clsx(
                {
                  'text-iqGradientColor':
                    (hoveredStar && index + 1 <= hoveredStar) ||
                    (!hoveredStar && index + 1 <= minStars),
                  'text-iqGray':
                    (hoveredStar && !(index + 1 <= hoveredStar)) ||
                    (!hoveredStar && !(index + 1 <= minStars)),
                },
                'h-5 w-5',
              )}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RatingSection;
