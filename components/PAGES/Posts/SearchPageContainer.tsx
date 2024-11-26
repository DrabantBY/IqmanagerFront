import { useCallback, useEffect, useState } from "react";
import { useWindowSize } from "../../../hooks/useWindowSize";
import { Post } from "../../../store/Posts/postsSlice";
import PostCardsContainer from "./PostCardsContainer";
import Parameters from "./Components/Parameters";
import PostsMenu from "./Components/PostsMenu/PostsMenu";
import Pagination from "./Components/Pagination";
import ErrorContainer from "../../UI/Errors/ErrorContainer";
import { SearchIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import PageHeader from "../../UI/PageHeader";
import SearchBar from "../../UI/SearchBar.tsx/SearchBar";

export interface PostsState {
  postsList?: Post[];
  postsNumber?: number;
}
interface Props {
  pageOptions: {
    sorting: "su" | "pu" | "pd" | "sd" | "none";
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

const SearchPageContainer = ({ data, pageOptions }: Props) => {
  const { t } = useTranslation("postspage");
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  // width is needed to automatically disable menu on mobile size
  const { width } = useWindowSize();
  useEffect(() => {
    if (width >= 768 && showMobileMenu) {
      setShowMobileMenu(false);
    }
  }, [width, showMobileMenu]);
  // ================================

  const linkForSubmit = useCallback(() => {
    const url = `/search?value=${pageOptions.searchValue}&sort=${pageOptions.sorting}&q=${pageOptions.postsPerPage}&p=1`;
    return url;
  }, [
    pageOptions.postsPerPage,
    pageOptions.searchValue,
    pageOptions.sorting,
  ])();

  const linkForPagination = useCallback(() => {
    const url = `/search?value=${pageOptions.searchValue}&sort=${
      pageOptions.sorting
    }&q=${pageOptions.postsPerPage}&p=###page###${
      pageOptions.minPrice ? `&minPrice=${pageOptions.minPrice}` : ""
    }${pageOptions.maxPrice ? `&maxPrice=${pageOptions.maxPrice}` : ""}${
      pageOptions.minStars ? `&minRating=${pageOptions.minStars}` : ""
    }`;
    return url;
  }, [
    pageOptions.maxPrice,
    pageOptions.minPrice,
    pageOptions.minStars,
    pageOptions.postsPerPage,
    pageOptions.searchValue,
    pageOptions.sorting,
  ])();
  const linkForSorting = useCallback(() => {
    const url = `/search?value=${pageOptions.searchValue}&q=${
      pageOptions.postsPerPage
    }&p=1${pageOptions.minPrice ? `&min=${pageOptions.minPrice}` : ""}${
      pageOptions.maxPrice ? `&max=${pageOptions.maxPrice}` : ""
    }${pageOptions.minStars ? `&stars=${pageOptions.minStars}` : ""}`;
    return url;
  }, [
    pageOptions.maxPrice,
    pageOptions.minPrice,
    pageOptions.minStars,
    pageOptions.postsPerPage,
    pageOptions.searchValue,
  ])();
  const linkForReset = useCallback(() => {
    const url = `/search?value=${pageOptions.searchValue}&sort=none&q=16&p=1`;
    return url;
  }, [pageOptions.searchValue])();

  return (
    <div
      className={`w-full flex flex-col max-w-8xl ${
        showMobileMenu ? "h-0 overflow-hidden" : "h-full min-h-screen"
      }`}
    >
      {/* PAGE HEADER */}
      <PageHeader title={`${t("search")}: ${data.searchValue}`}>
        <div className="md:ml-4 text-slate-500/80 text-sm">
          {t("results")}: {data.numPosts}
        </div>
      </PageHeader>
      {/*PAGE BODY */}
      <div className={`flex flex-col h-full w-full`}>
        <Parameters
          linkForSorting={linkForSorting}
          sorting={pageOptions.sorting}
          setShowMobileMenu={setShowMobileMenu}
        />
        <div className="md:flex h-full w-full relative md:space-x-6">
          <div
            className={`w-full max-w-[210px] h-auto hidden md:inline-block relative`}
          >
            <PostsMenu
              linkForSubmit={linkForSubmit}
              linkForReset={linkForReset}
              pageOptions={pageOptions}
              menuMode="DESKTOP"
              setShowMobileMenu={setShowMobileMenu}
            />
          </div>
          <div className="w-1 h-auto border-l"></div>
          {/* POSTS VIEW */}
          <div className="h-auto w-full flex flex-col justify-between">
            {data.data && data.data.length > 0 ? (
              <PostCardsContainer
                posts={{ postsList: data.data, postsNumber: data.numPosts }}
              />
            ) : (
              <ErrorContainer
                title={t("no-results-found")}
                icon={<SearchIcon />}
              >
                <div className="w-full mt-16">
                  <SearchBar />
                </div>
              </ErrorContainer>
            )}
          </div>
        </div>
        {data && data.numPosts > 0 && (
          <Pagination
            currentPage={pageOptions.currentPage - 1}
            numPosts={data.numPosts}
            postsPerPage={pageOptions.postsPerPage}
            linkForPagination={linkForPagination}
          />
        )}
      </div>
      {/* MOBILE MENU */}
      {showMobileMenu && (
        <div
          className={`w-screen md:hidden animate-popup z-50 h-screen fixed top-0 left-0 bg-slate-50 flex flex-col`}
        >
          <PostsMenu
            linkForSubmit={linkForSubmit}
            linkForReset={linkForReset}
            pageOptions={pageOptions}
            menuMode="DESKTOP"
            setShowMobileMenu={setShowMobileMenu}
          />
        </div>
      )}
    </div>
  );
};

export default SearchPageContainer;
