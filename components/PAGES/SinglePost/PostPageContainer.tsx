import { IndividualPost } from '../../../store/Posts/postByIdSlice';
import AddToBasketContainer from './Components/AddToBasketComponents/AddToBasketContainer';
import PhotosContainer from './Components/Media/PhotosContainer';
import PostHeader from './Sections/PostHeader';
import ExtrasContainer from './Sections/ExtrasContainer';
import TranslatableDescription from './Sections/TranslatableDescription';
import PDFContainer from './Sections/PDFContainer';
import DetailsSection from './Sections/DetailsSection/DetailsSection';
import { useEffect, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import {
  selectedEventSlice,
  setSelectedEventId,
} from '../../../store/SelectedEvent/selectedEventSlice';
import PostReviews from './Sections/PostReviews/PostReviews';
import Breadcrumb from '../Categories/Breadcrumb';
import clsx from 'clsx';
import TabsContainer, { Panel } from '../../UI/TabsContainer/TabsContainer';
import { useAppDispatch } from '../../../store/store';

interface Props {
  post: IndividualPost;
}

const PostPageContainer = ({ post }: Props) => {
  const Panels: Panel[] = useMemo(
    () => [
      {
        title: 'Характеристики',
        component: <DetailsSection post={post} />,
        query: 'details',
      },
      ...(post.comments?.length
        ? [
            {
              title: 'Отзывы',
              component: <PostReviews comments={post.comments} />,
              query: 'reviews',
            },
          ]
        : []),
    ],
    [post],
  );
  

  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(selectedEventSlice.actions.reset());

    dispatch(setSelectedEventId(post.id));
  }, [dispatch, post.extra, post.id]);

  return (
    post && (
      <div
        id="POST_PAGE_CONTAINER"
        className={clsx(
          'post__container h-auto w-full flex flex-row sm:mb-[48px] md:mb-[109px] lg:mb-[189px]',
        )}
      >
        <div className="flex flex-col gap-y-6 h-auto w-full">
          <Breadcrumb data={post.history ?? []} origin="POST_PAGE" />
          <div className="flex w-full gap-x-6 gap-y-6 lg:flex-row sm:flex-col">
            <div className="flex flex-col lg:w-[65%] lg:gap-y-12 md:gap-y-9 sm:gap-y-6 justify-start">
              <div className="flex flex-col gap-y-6 md:flex-row gap-x-6 justify-center bg-white md:rounded-iqL sm:rounded-iqM xl:py-6 xl:px-6 md:pt-2 md:pl-2 md:pr-[18px] md:pb-[18px] sm:px-2 sm:pt-2 sm:pb-6">
                <PhotosContainer
                  photos={[
                    { id: post.image, path: post.image },
                    ...(post.imagesSet ?? []),
                  ]}
                  videos={post.videoSet ?? []}
                  width={'400px'}
                />
                <div className="flex flex-col md:flex-col w-full gap-y-6">
                  <PostHeader post={post} />
                  <TranslatableDescription description={post.title} />
                  {/* PDFS */}
                  {post.pdfSet && post.pdfSet.length > 0 && (
                    <PDFContainer pdfSet={post.pdfSet} />
                  )}
                </div>
              </div>
              <div
                id="extras_container"
                className="flex self-start w-full h-auto flex-col gap-y-2"
              >
                {post.extra?.map((extra, index) => {
                  const isExtra = extra.ratesAndServices.length > 0;
                  if (!isExtra) return null;
                  return (
                    <ExtrasContainer
                      postCurrency={post.currency}
                      mode="NORMAL"
                      extra={extra}
                      key={`post-extra-section-${extra.title}-${index}`}
                    />
                  );
                })}
              </div>

              {/* TABS */}
              <TabsContainer panels={Panels} />
            </div>
            <aside
              id="bascket_container"
              className="w-full lg:w-[35%] h-max bg-white md:rounded-iqL sm:rounded-iqM p-6"
            >
              <AddToBasketContainer post={post} />
            </aside>
          </div>
        </div>
      </div>
    )
  );
};

export default PostPageContainer;
