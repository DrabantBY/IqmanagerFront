// TRANSLATION DONE
import { useCallback, useEffect, useState } from "react";
import { useWindowSize } from "../../../hooks/useWindowSize";
import { useSelector } from "react-redux";
import { AppState } from "../../../store/store";
import PostCardsContainer from "./PostCardsContainer";
import Parameters from "./Components/Parameters";
import PostsMenu from "./Components/PostsMenu/PostsMenu";
import Pagination from "./Components/Pagination";
import ErrorContainer from "../../UI/Errors/ErrorContainer";
import { EmojiSadIcon, SearchIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import Breadcrumb from "../Categories/Breadcrumb";
import PageHeader from "../../UI/PageHeader";
import { PostsPageOptionsType } from "../../../pages/posts/[pid]/[page]";
import LocationSelectionBar from "./Components/LocationSelectionBar";

interface Props {
  pageOptions: PostsPageOptionsType;
  id: number;
}

const PostsPageContainer = ({ id, pageOptions }: Props) => {
  const linkRegion = useCallback(
    () =>
      `${pageOptions.country ? `&country=${pageOptions.country}` : ""}${
        pageOptions.region ? `&region=${pageOptions.region}` : ""
      }${pageOptions.city ? `&city=${pageOptions.city}` : ""}`,
    [pageOptions.city, pageOptions.country, pageOptions.region]
  )();

  const linkPriceRating = useCallback(
    () =>
      `${pageOptions.minPrice ? `&minPrice=${pageOptions.minPrice}` : ""}${
        pageOptions.maxPrice ? `&maxPrice=${pageOptions.maxPrice}` : ""
      }${pageOptions.minStars ? `&minRating=${pageOptions.minStars}` : ""}`,
    [pageOptions.maxPrice, pageOptions.minPrice, pageOptions.minStars]
  )();

  const linkForSubmit = useCallback(() => {
    const url = `/posts/${pageOptions.id}/0?sort=${pageOptions.sorting}&perPage=${pageOptions.postsPerPage}${linkRegion}`;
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
    const url = `/posts/${pageOptions.id}/###page###?perPage=${pageOptions.postsPerPage}${linkPriceRating}${linkRegion}`;
    return url;
  }, [linkPriceRating, linkRegion, pageOptions.id, pageOptions.postsPerPage])();

  const linkForReset = useCallback(() => {
    const url = `/posts/${pageOptions.id}/0?sort=pu${linkRegion}`;
    return url;
  }, [linkRegion, pageOptions.id])();

  // ===============================================================

  const posts = useSelector((state: AppState) => state.posts[id]);
  const { t } = useTranslation("postspage");
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const { width } = useWindowSize();
  useEffect(() => {
    if (width >= 768 && showMobileMenu) {
      setShowMobileMenu(false);
    }
  }, [width, showMobileMenu]);

  if (!posts) {
    return <></>;
  }
  if (!posts || posts.error) {
    return (
      <ErrorContainer title={t("page-not-exists")} icon={<EmojiSadIcon />} />
    );
  }
  return (
    <div
      className={`w-full flex flex-col max-w-8xl ${
        showMobileMenu ? "h-0 overflow-hidden" : "h-full min-h-screen"
      } `}
    >
      {/* PAGE HEADER */}
      <PageHeader
        breadcrumb={
          <Breadcrumb
            data={posts.breadcrumbData}
            currentId={posts.currentId}
            origin="CATEGORIES_PAGE"
          />
        }
        title={posts.currentCategoryName}
      >
        <div className="md:ml-3 h-full w-auto text-sm flex items-center text-slate-500/80">
          {`${t("results-plural")}: ${posts.postsNumber}`}
        </div>
      </PageHeader>

      {/*PAGE BODY */}
      <div className={`flex flex-col h-full w-full  `}>
        <Parameters
          linkForSorting={linkForSorting}
          setShowMobileMenu={setShowMobileMenu}
          sorting={pageOptions.sorting}
          pageOptions={pageOptions}
        />
        <div className=" md:flex h-full w-full relative md:space-x-6">
          <div
            className={`w-full max-w-[210px] h-auto  hidden md:inline-block relative`}
          >
            <PostsMenu
              pageOptions={pageOptions}
              linkForReset={linkForReset}
              linkForSubmit={linkForSubmit}
              menuMode="DESKTOP"
              setShowMobileMenu={setShowMobileMenu}
            />
          </div>
          <div className="w-1 h-auto border-l"></div>
          {/* POSTS VIEW */}
          <div className="h-auto w-full flex flex-col  justify-between">
            {posts.postsList && posts.postsList.length > 0 && (
              <PostCardsContainer categoryId={id} posts={posts} />
            )}
            {posts.postsList && posts.postsList.length === 0 && (
              <ErrorContainer
                title={t("no-results-found")}
                icon={<SearchIcon />}
              >
                <LocationSelectionBar
                  linkForSorting={linkForSorting}
                  pageOptions={pageOptions}
                />
              </ErrorContainer>
            )}
          </div>
        </div>
        {posts.postsList && posts.postsList.length > 0 && (
          <Pagination
            currentPage={pageOptions.currentPage}
            linkForPagination={linkForPagination}
            postsPerPage={pageOptions.postsPerPage}
            numPosts={posts.postsNumber}
            decrementPageBy={1}
          />
        )}
      </div>

      {/* MOBILE MENU */}
      {showMobileMenu && (
        <div
          className={`w-screen md:hidden animate-popup z-50 h-screen fixed top-0 left-0 bg-slate-50
            flex flex-col `}
        >
          <PostsMenu
            pageOptions={pageOptions}
            linkForReset={linkForReset}
            linkForSubmit={linkForSubmit}
            menuMode="MOBILE"
            setShowMobileMenu={setShowMobileMenu}
          />
        </div>
      )}
    </div>
  );
};

export default PostsPageContainer;
