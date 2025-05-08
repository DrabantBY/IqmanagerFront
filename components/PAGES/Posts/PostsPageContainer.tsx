import { useCallback, useEffect, useState } from 'react';
import { useWindowSize } from '../../../hooks/useWindowSize';
import { useSelector } from 'react-redux';
import { AppState } from '../../../store/store';
import PostCardsContainer from './PostCardsContainer';
import Parameters from './Components/Parameters';
import PostsMenu from './Components/PostsMenu/PostsMenu';
import Pagination from './Components/Pagination';
import ErrorContainer from '../../UI/Errors/ErrorContainer';
import { EmojiSadIcon, SearchIcon } from '@heroicons/react/outline';
import { useTranslation } from 'next-i18next';
import Breadcrumb from '../Categories/Breadcrumb';
import PageHeader from '../../UI/PageHeader';
import { PostsPageOptionsType } from '../../../pages/posts/[pid]/[page]';
import LocationSelectionBar from './Components/LocationSelectionBar';
import { useLSLocation } from '../Categories/CategoryCard';

interface Props {
  pageOptions: PostsPageOptionsType;
  id: number;
}

const PostsPageContainer = ({ id, pageOptions }: Props) => {
  const [resetLink, setResetLink] = useState<string | null>(null);
  const [userLocation] = useLSLocation();

  const linkRegion = useCallback(
    () =>
      `${pageOptions.country ? `&country=${encodeURIComponent(pageOptions.country)}` : ''}${
        pageOptions.region
          ? `&region=${encodeURIComponent(pageOptions.region)}`
          : ''
      }${pageOptions.city ? `&city=${encodeURIComponent(pageOptions.city)}` : ''}`,
    [pageOptions.city, pageOptions.country, pageOptions.region],
  )();

  const linkPriceRating = useCallback(
    () =>
      `${pageOptions.minPrice ? `&minPrice=${pageOptions.minPrice}` : ''}${
        pageOptions.maxPrice ? `&maxPrice=${pageOptions.maxPrice}` : ''
      }${pageOptions.minStars ? `&minRating=${pageOptions.minStars}` : ''}`,
    [pageOptions.maxPrice, pageOptions.minPrice, pageOptions.minStars],
  )();

  const linkForSubmit = useCallback(() => {
    const url = `/posts/${pageOptions.id}/0?order=${encodeURIComponent(pageOptions.sorting ?? '')}&perPage=${pageOptions.postsPerPage}${linkRegion}`;
    return url;
  }, [
    linkRegion,
    pageOptions.id,
    pageOptions.postsPerPage,
    pageOptions.sorting,
  ])();

  const linkForSorting = useCallback(() => {
    const url = `/posts/${pageOptions.id}/0?perPage=${pageOptions.postsPerPage}${linkPriceRating}`;
    return url;
  }, [linkPriceRating, pageOptions.id, pageOptions.postsPerPage])();

  const linkForPagination = useCallback(() => {
    const url = `/posts/${pageOptions.id}/page?perPage=${pageOptions.postsPerPage}&order=${encodeURIComponent(pageOptions.sorting ?? '')}${linkPriceRating}${linkRegion}`;
    return url;
  }, [
    linkPriceRating,
    linkRegion,
    pageOptions.id,
    pageOptions.postsPerPage,
    pageOptions.sorting,
  ])();

  const linkForReset = useCallback(() => {
    const url = `/posts/${pageOptions.id}/0?order=${encodeURIComponent('price,asc')}${
      userLocation && userLocation.country
        ? `&country=${encodeURIComponent(userLocation.country)}`
        : ''
    }${userLocation && userLocation.region ? `&region=${encodeURIComponent(userLocation.region)}` : ''}${
      userLocation && userLocation.city
        ? `&city=${encodeURIComponent(userLocation.city)}`
        : ''
    }`;
    return url;
  }, [pageOptions.id, userLocation]);

  useEffect(() => {
    const url = linkForReset();
    setResetLink(url);
  }, [linkForReset]);

  // ===============================================================
  const posts = useSelector((state: AppState) => state.posts[id]);
  const { t } = useTranslation('postspage');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const { width } = useWindowSize();

  useEffect(() => {
    if (width !== undefined && width >= 768 && showMobileMenu) {
      setShowMobileMenu(false);
    }
  }, [width, showMobileMenu]);

  if (!posts) {
    return <></>;
  }
  if (posts.error) {
    return (
      <ErrorContainer title={t('page-not-exists')} icon={<EmojiSadIcon />} />
    );
  }

  return (
    <>
      {/* PAGE HEADER */}
      <PageHeader
        categoryTree={posts.breadcrumbData}
        breadcrumb={
          <Breadcrumb
            data={posts.breadcrumbData}
            currentId={posts.currentId}
            origin="CATEGORIES_PAGE"
          />
        }
        title={posts.currentCategoryName ?? ''}
        categoryTitle={posts.currentCategoryTitle ?? ''}
        bannerClassName='bg-[url("/assets/redesigned/banners/category_banner.png")] bg-cover bg-center bg-no-repeat md:py-[100px] md:px-[120px] sm:py-[73px] sm:px-[45px] sm:rounded-iqM md:rounded-iqL lg:rounded-iqXl'
      />

      {/* PAGE BODY */}
      <section>
        <div className="posts__container lg:pb-[189px] md:pb-[109px] sm:pb-[77px]">
          <div className="flex w-full justify-between items-start 2xl:flex-row sm:flex-col-reverse 2xl:mb-[48px] md:mb-[38px] sm:mb-6 gap-x-2">
            <div className="flex gap-x-2 items-start relative md:flex-row sm:flex-col-reverse gap-y-2">
              <PostsMenu
                pageOptions={pageOptions}
                linkForReset={resetLink ?? ''}
                linkForSubmit={linkForSubmit}
                menuMode="DESKTOP"
                setShowMobileMenu={setShowMobileMenu}
              />
              <Parameters
                linkForSorting={linkForSorting}
                setShowMobileMenu={setShowMobileMenu}
                sorting={pageOptions.sorting ?? 'none'}
                pageOptions={pageOptions}
              />
            </div>
            <div className="flex flex-col gap-y-2 2xl:items-end sm:items-start">
              <LocationSelectionBar
                linkForSorting={linkForSorting}
                pageOptions={pageOptions}
              />
              <div className="text-sm flex items-center text-iqPurple sm:pl-2 2xl:pl-0">
                {`${t('results-plural')}: ${pageOptions.quantity}`}
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center sm:gap-y-[48px] md:gap-y-[38px] lg:gap-y-[80px] xl:gap-y-[100px]">
            {posts.postsList && posts.postsList.length > 0 && (
              <PostCardsContainer
                categoryId={id}
                posts={{
                  ...posts,
                  postsNumber: posts.postsNumber ?? undefined,
                }}
              />
            )}
            {posts.postsList && posts.postsList.length === 0 && (
              <ErrorContainer
                title={t('no-results-found')}
                icon={<SearchIcon />}
              >
                <h2 className="title">Попробуйте изменить параметры поиска</h2>
              </ErrorContainer>
            )}
            {posts.postsList && posts.postsList.length > 0 && (
              <Pagination
                currentPage={pageOptions.currentPage}
                linkForPagination={linkForPagination}
                postsPerPage={pageOptions.postsPerPage}
                numPosts={posts.postsNumber ?? 0}
                decrementPageBy={1}
              />
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default PostsPageContainer;
