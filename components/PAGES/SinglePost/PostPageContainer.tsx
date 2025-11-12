import { useEffect, useMemo } from 'react';

import { useAppDispatch } from 'store/store';
import {
  selectedEventSlice,
  setSelectedEventId,
} from 'store/SelectedEvent/selectedEventSlice';

import AddToBasketContainer from './Components/AddToBasketComponents/AddToBasketContainer';
import PhotosContainer from './Components/Media/PhotosContainer';

import PostHeader from './Sections/PostHeader';
import ExtrasContainer from './Sections/ExtrasContainer';
import TranslatableDescription from './Sections/TranslatableDescription';
import PDFContainer from './Sections/PDFContainer';
import DetailsSection from './Sections/DetailsSection/DetailsSection';
import PostReviews from './Sections/PostReviews/PostReviews';

import TabsContainer, { Panel } from '../../UI/TabsContainer/TabsContainer';
import type { PostType } from '@common/types';

interface Props {
  post: PostType.Description;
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
      <div className="lg:flex gap-2 mt-4">
        <div>
          <div>
            <PhotosContainer
              photos={[
                { id: post.id, path: post.image },
                ...(post.imagesSet ?? []),
              ]}
              videos={post.videoSet ?? []}
            />
            <div className="mt-4">
              <PostHeader post={post} />
              <TranslatableDescription description={post.title} />

              {post.pdfSet && post.pdfSet.length > 0 && (
                <PDFContainer pdfSet={post.pdfSet} />
              )}
            </div>
          </div>
          <div>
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

          <TabsContainer panels={Panels} />
        </div>
        <aside className="lg:min-w-[400px] xl:min-w-[500px]">
          <AddToBasketContainer post={post} />
        </aside>
      </div>
    )
  );
};

export default PostPageContainer;
