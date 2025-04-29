// TRANSLATION DONE
// import { StarIcon } from '@heroicons/react/solid';
// import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { useTranslate } from '../../../../../hooks/useTranslate';
import { CommentType } from '../../../../../store/Posts/postByIdSlice';
import formatEventDate from '../../../../../utils/formatEventDate';
import { LocalesEnum } from '../../../../Modal/LanguageAndLocation/LanguageSelection';
import RatingContainer from '../../../../UI/PostCard/components/RatingContainer';

interface Props {
  comment: CommentType;
}
const ReviewCard = ({ comment }: Props) => {
  // const { t } = useTranslation('singlepost');
  const locale = useRouter().locale;
  const { value, DefaultButton, isLoading, toggleTranslate, shouldTranslate } =
    useTranslate(comment.text, '', locale ?? 'ru');

  return (
    <div className="w-full bg-white md:rounded-iqL sm:rounded-iqM p-6 flex flex-col gap-y-2">
      {/* TOP */}
      <div className="flex w-full justify-between items-center">
        <div className="flex items-center gap-x-2">
          <span className="boldText">{comment.name}</span>
          <RatingContainer stars={comment.stars} />
          {/* <span className="text-amber-500 text-base flex items-baseline">
            {comment.stars.}
            <StarIcon className="h-5 w-5 text-yellow-500 translate-y-[4px]" />
          </span> */}
        </div>
        <div className="flex items-center gap-x-2 justify-end">
          <div className="smallText text-iqGray">
            {formatEventDate({
              dateEvent: comment.date,
              locale: locale as LocalesEnum,
              needTime: false,
            })}
          </div>
          <DefaultButton
            loading={isLoading}
            onClick={() => toggleTranslate((val) => !val)}
            shouldTranslate={shouldTranslate}
          />
        </div>
      </div>
      {/* Bottom */}
      <div className="h-full flex flex-col gap-y-2">
        <p
          className={`text relative
          before:content-['“'] before:absolute
          before:-translate-x-[12px] before:-translate-y-[2px]
          before:text
          after:content-['”'] after:absolute
          after:top-full after:-translate-y-[12px] after:translate-x-[2px]
        after:text
          `}
        >
          {value}
        </p>
      </div>
    </div>
  );
};

export default ReviewCard;
