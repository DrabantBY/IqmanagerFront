// TRANSLATION DONE

import { ThumbUpIcon } from '@heroicons/react/outline';
import clsx from 'clsx';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { IndividualPost } from '../../../../store/Posts/postByIdSlice';
import { formatNumReviews } from '../../../../utils/formatNumReviews';
import { formatViews } from '../../../../utils/formatViews';
import HoverIcon from '../../../UI/HoverIcon/HoverIcon';
import { StarIcon } from '@heroicons/react/solid';
import PercentIcon from '@mui/icons-material/Percent';
// import PageHeader from '../../../UI/PageHeader';
import RatingContainer from '../../../UI/PostCard/components/RatingContainer';
// import Breadcrumb from '../../Categories/Breadcrumb';

interface Props {
  post: IndividualPost;
}
const PostHeader = ({ post }: Props) => {
  const { t } = useTranslation('singlepost');
  const router = useRouter();
  const currentLocale = router.locale;
  return (
    <div
      id="post__pageHeader"
      className="flex w-full h-auto flex-col mb-4 lg:mb-0 pb-2"
    >
      <h1 className="title md:mb-[18px] xl:mb-6">{post.name}</h1>
      <div className="flex flex-col gap-y-2 w-full">
        <div className="flex items-center justify-between w-full">
          {/* NUMBER OF VIEWS */}
          <span className="smallText">
            {currentLocale === 'ru'
              ? formatViews(post.views)
              : `${t('views')}: ${post.views}`}
          </span>
          {/* POST NUMBER */}
          <span className="smallText">
            {t('post-number')}: {post.id}
          </span>
        </div>
        <div className="smallText text-iqDarkGray">{post.address}</div>
        <div className="flex justify-between  gap-2 w-full">
          <div className='flex items-center gap-x-[10px]'>
              {/* STARS */}
              <div className="flex">
              <RatingContainer stars={post.stars} like={post.like} />
              {/* {[0, 1, 2, 3, 4].map((star, index) => (
                <StarIcon
                  key={`header-star-${index}`}
                  className={clsx(
                    {
                      'text-yellow-500': index + 1 <= post.stars,
                      'text-slate-300/70': !(index + 1 <= post.stars),
                    },
                    'h-6 w-6',
                  )}
                />
              ))} */}
            </div>
            {/* REVIEWS */}
            <div className="flex">
              <a
                href="#reviews"
                className={clsx(
                  {
                    'text-iqGray hover:text-iqGradientColor cursor-pointer transition-colors':
                      post.comments?.length > 0,
                    'text-slate-500/80 hover:text-slate-500/80 cursor-text transition-colors':
                      post.comments?.length <= 0,
                  },
                  'w-auto smallText text-iqGray',
                )}
              >
                {currentLocale === 'ru'
                  ? formatNumReviews(post.comments?.length)
                  : `${t('reviews')}: ${post.comments?.length}`}
              </a>
            </div>

          </div>
          
          <div className='flex items-center gap-2'>
          {post?.like && (
            <div className="flex items-center">
              <HoverIcon
                child={
                  <ThumbUpIcon className="h-5 w-5 text-iqGradientColor transition-colors" />
                }
                text={'Рекомендовано IQM'}
              />
              <span className="smallText ml-2 hidden">
                {'Рекомендовано IQM'}
              </span>
            </div>
          )}
          {post?.lowPrice && (
            <div className="flex items-center">
              <HoverIcon
                child={
                  <PercentIcon
                  className="h-5 w-5 text-iqGradientColor transition-colors"
                  />
                }
                text={'Низкая цена'}
              />
              <span className="smallText ml-2 hidden">
                {'Низкая цена'}
              </span>
            </div>
          )}
          {post?.star && (
            <div className="flex items-center">
              <HoverIcon
                child={
                  <StarIcon className="h-5 w-5 text-iqGradientColor transition-colors" />
                }
                text={'Звезда'}
              />
              <span className="smallText ml-2 hidden">
                {'Звезда'}
              </span>
            </div>
          )}
        </div>
        </div>
      </div>
    </div>
  );
};

export default PostHeader;
