// TRANSLATION DONE

import { useState } from 'react';
import { CommentType } from '../../../../../store/Posts/postByIdSlice';
import Button from '../../../../UI/Buttons/Button';
import ReviewCard from './ReviewCard';

interface Props {
  comments: CommentType[];
  isTitle?: boolean;
}

const defaultNumReviews = 4;

const PostReviews = ({ comments, isTitle = false }: Props) => {
  const [showAll, setShowAll] = useState(false);
  const toggleShowAll = () => {
    setShowAll(!showAll);
  };
  return (
    <div className="flex w-full flex-col">
      {isTitle && (
        <h3 className="text mb-2" id="reviews">
          Отзывы
          <span className="text ml-2">{comments.length}</span>
        </h3>
      )}
      <div className="flex flex-col gap-y-2">
        {comments
          .slice(0, showAll ? comments.length : defaultNumReviews)
          .map((comment, index) => (
            <ReviewCard
              key={`review-card-${index}-${comments[index].name}`}
              comment={comments[index]}
            />
          ))}
      </div>
      {comments.length > defaultNumReviews && (
        <div className="mx-auto my-6">
          <Button
            title={showAll ? 'Скрыть' : 'Все отзывы'}
            style="TRANSPARENT"
            overwriteBtnStyle="w-fit"
            onClick={toggleShowAll}
          />
        </div>
      )}
    </div>
  );
};

export default PostReviews;
