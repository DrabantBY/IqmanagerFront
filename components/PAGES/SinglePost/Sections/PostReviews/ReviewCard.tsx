import { useRouter } from 'next/router';
import { CommentType } from '../../../../../store/Posts/postByIdSlice';
import formatEventDate from '../../../../../utils/formatEventDate';
import { LocalesEnum } from '../../../../Modal/LanguageAndLocation/LanguageSelection';
import RatingContainer from '../../../../UI/PostCard/components/RatingContainer';

interface Props {
  comment: CommentType;
}
const ReviewCard = ({ comment }: Props) => {
  const { locale } = useRouter();

  return (
    <div className="w-full bg-white md:rounded-iqL sm:rounded-iqM p-6 flex flex-col gap-y-2">
      {/* TOP */}
      <div className="flex w-full justify-between items-center">
        <div className="flex items-center gap-x-2">
          <span className="boldText">{comment.name}</span>
          <RatingContainer stars={comment.stars} />
        </div>
        <div className="flex items-center gap-x-2 justify-end">
          <div className="smallText text-iqGray">
            {formatEventDate({
              dateEvent: comment.date,
              locale: (locale ?? 'ru') as LocalesEnum,
              needTime: false,
            })}
          </div>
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
          {comment.text}
        </p>
      </div>
    </div>
  );
};

export default ReviewCard;
