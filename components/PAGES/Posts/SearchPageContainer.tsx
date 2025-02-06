// import { useCallback, useEffect, useState } from 'react';
// import { useWindowSize } from '../../../hooks/useWindowSize';
import { Post } from '../../../store/Posts/postsSlice';
// import PostCardsContainer from './PostCardsContainer';
// import Parameters from './Components/Parameters';
// import PostsMenu from './Components/PostsMenu/PostsMenu';
// import Pagination from './Components/Pagination';
// import ErrorContainer from '../../UI/Errors/ErrorContainer';
// import { SearchIcon } from '@heroicons/react/outline';
// import { useTranslation } from 'next-i18next';
// import PageHeader from '../../UI/PageHeader';

export interface PostsState {
  postsList?: Post[];
  postsNumber?: number;
}
interface Props {
  pageOptions: {
    sorting: 'su' | 'pu' | 'pd' | 'sd' | 'none';
    currentPage: number;
    postsPerPage: number;
    searchValue: string;
    minPrice: number;
    maxPrice: number;
    minStars: number;
  };
  data: {
    data: Post[];
    numPosts: number;
    searchValue: string;
  };
}

// const SearchPageContainer = ({ data, pageOptions }: Props) => {
//   const { t } = useTranslation('postspage');
//   const [showMobileMenu, setShowMobileMenu] = useState(false);
//   // width is needed to automatically disable menu on mobile size
//   const { width } = useWindowSize();
//   useEffect(() => {
//     if (width >= 768 && showMobileMenu) {
//       setShowMobileMenu(false);
//     }
//   }, [width, showMobileMenu]);
//   // ================================

//   const linkForSubmit = useCallback(() => {
//     const url = `/search?value=${pageOptions.searchValue}&sort=${pageOptions.sorting}&q=${pageOptions.postsPerPage}&p=1`;
//     return url;
//   }, [
//     pageOptions.postsPerPage,
//     pageOptions.searchValue,
//     pageOptions.sorting,
//   ])();

//   const linkForPagination = useCallback(() => {
//     const url = `/search?value=${pageOptions.searchValue}&sort=${
//       pageOptions.sorting
//     }&q=${pageOptions.postsPerPage}&p=page${
//       pageOptions.minPrice ? `&minPrice=${pageOptions.minPrice}` : ''
//     }${pageOptions.maxPrice ? `&maxPrice=${pageOptions.maxPrice}` : ''}${
//       pageOptions.minStars ? `&minRating=${pageOptions.minStars}` : ''
//     }`;
//     return url;
//   }, [
//     pageOptions.maxPrice,
//     pageOptions.minPrice,
//     pageOptions.minStars,
//     pageOptions.postsPerPage,
//     pageOptions.searchValue,
//     pageOptions.sorting,
//   ])();
//   const linkForSorting = useCallback(() => {
//     const url = `/search?value=${pageOptions.searchValue}&q=${
//       pageOptions.postsPerPage
//     }&p=1${pageOptions.minPrice ? `&min=${pageOptions.minPrice}` : ''}${
//       pageOptions.maxPrice ? `&max=${pageOptions.maxPrice}` : ''
//     }${pageOptions.minStars ? `&stars=${pageOptions.minStars}` : ''}`;
//     return url;
//   }, [
//     pageOptions.maxPrice,
//     pageOptions.minPrice,
//     pageOptions.minStars,
//     pageOptions.postsPerPage,
//     pageOptions.searchValue,
//   ])();
//   const linkForReset = useCallback(() => {
//     const url = `/search?value=${pageOptions.searchValue}&sort=none&q=16&p=1`;
//     return url;
//   }, [pageOptions.searchValue])();

//   return (
//     <>
//       {/* className={clsx(
//         {
//           'h-0 overflow-hidden': showMobileMenu,
//           'h-full min-h-screen': !showMobileMenu,
//         },
//         'w-full animate-fadein flex flex-col max-w-8xl',
//       )} */}
//       {/* PAGE HEADER */}
//       <PageHeader
//         title={`${t('search')}: ${data.searchValue}`}
//         subtitle={`${t('results')}: ${data.numPosts}`}
//       />
//       {/* <div className="md:ml-4 text-slate-500/80 text-sm">
//           {t('results')}: {data.numPosts}
//         </div> */}
//       {/* </PageHeader> */}
//       {/*PAGE BODY */}
//       <div className="posts__container lg:pb-[189px] md:pb-[109px] sm:pb-[77px]">
//         <div className="flex w-full justify-between items-start 2xl:flex-row sm:flex-col-reverse 2xl:mb-[48px] md:mb-[38px] sm:mb-6 gap-x-2">
//           <div className="flex gap-x-2 items-start relative md:flex-row sm:flex-col-reverse gap-y-2">
//             <PostsMenu
//               linkForSubmit={linkForSubmit}
//               linkForReset={linkForReset}
//               pageOptions={pageOptions}
//               menuMode="DESKTOP"
//               setShowMobileMenu={setShowMobileMenu}
//             />
//             <Parameters
//               linkForSorting={linkForSorting}
//               sorting={pageOptions.sorting}
//               setShowMobileMenu={setShowMobileMenu}
//             />
//           </div>
//         </div>
//         <div className="flex flex-col items-center sm:gap-y-[48px] md:gap-y-[38px] lg:gap-y-[80px] xl:gap-y-[100px]">
//           {data.data && data.data.length > 0 ? (
//             <PostCardsContainer
//               posts={{ postsList: data.data, postsNumber: data.numPosts }}
//             />
//           ) : (
//             <ErrorContainer title={t('no-results-found')} icon={<SearchIcon />}>
//               <h2 className="title">Попробуйте изменить параметры поиска</h2>
//               {/* <div className="w-full mt-16">
//                 <SearchBar />
//               </div> */}
//             </ErrorContainer>
//           )}
//           {data && data.numPosts > 0 && (
//             <Pagination
//               currentPage={pageOptions.currentPage - 1}
//               numPosts={data.numPosts}
//               postsPerPage={pageOptions.postsPerPage}
//               linkForPagination={linkForPagination}
//             />
//           )}
//         </div>
//       </div>
//       {/* MOBILE MENU */}
//       {/* {showMobileMenu && (
//         <div className="w-screen md:hidden animate-popup z-50 h-screen fixed top-0 left-0 bg-slate-50 flex flex-col">
//           <PostsMenu
//             linkForSubmit={linkForSubmit}
//             linkForReset={linkForReset}
//             pageOptions={pageOptions}
//             menuMode="DESKTOP"
//             setShowMobileMenu={setShowMobileMenu}
//           />
//         </div>
//       )} */}
//     </>
//   );
// };

// export default SearchPageContainer;

export {}