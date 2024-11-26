import { SearchIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { ChangeEvent, useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import useDebounce from "../../../hooks/useDebounce";
import { useSearchPostsQuery } from "../../../store/api/iqmApi";
import { toggleModalOff } from "../../../store/Modal/modalSlice";
import { Post } from "../../../store/Posts/postsSlice";
import fallbackBase64Img from "../../../utils/fallbackBase64Img";
import { formatPrice } from "../../../utils/strings/formatPrice";
import truncateString from "../../../utils/strings/truncateString";
import FancyBtn from "../../UI/Buttons/FancyBtn";
import LoaderAbsolute from "../../UI/Loaders/LoaderAbsolute";
import ModalWrapper from "../Components/ModalWrapper";
import { LocalesEnum } from "../LanguageAndLocation/LanguageSelection";

const SearchModal = () => {
  const { t } = useTranslation("modals");
  const inputFieldRef = useRef<HTMLInputElement>(null);
  const [input, setInput] = useState("");
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const showPostersLink = (() => {
    const keywords = ["Единственный поставщик", "Авторские постановки"];
    for (let i = 0; i < keywords.length; i++) {
      const fmtKeyword = keywords[i].split(" ").join("").toLowerCase();
      const fmtInput = input.split(" ").join("").toLowerCase();
      if (fmtKeyword.includes(fmtInput) && input.length > 4) {
        return keywords[i];
      }
    }
    return null;
  })();
  const debouncedInput = useDebounce(input);
  const { data, isFetching, error } = useSearchPostsQuery(
    {
      searchEntry: debouncedInput,
      page: 1,
      quantity: 10,
    },
    {
      skip: input.length === 0 || debouncedInput.length === 0,
      refetchOnMountOrArgChange: true,
    }
  );
  const [searchDelay, setSearchDelay] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();
  const locale = router.locale;
  useEffect(() => {
    if (isFetching) {
      setSearchDelay(true);
    }
    let timer;
    if (searchDelay) {
      timer = setTimeout(() => {
        setSearchDelay(false);
      }, 400);
    }
    return () => {
      clearTimeout(timer);
    };
  }, [isFetching, searchDelay]);

  useEffect(() => {
    if (inputFieldRef.current) {
      inputFieldRef.current.focus();
    }

    const handleEnterPress = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        router.push(`/search?value=${input}`);
        dispatch(toggleModalOff());
      }
    };
    const refCopy = inputFieldRef;
    if (refCopy.current) {
      inputFieldRef.current.addEventListener("keyup", handleEnterPress);
    }
    return () => {
      if (refCopy.current) {
        refCopy.current.removeEventListener("keyup", handleEnterPress);
      }
    };
  }, [dispatch, input, router]);
  const { handleAddToHistory } = useSearchHistory();
  const handleSelectPost = (post: Post) => {
    handleAddToHistory(post.name);
    dispatch(toggleModalOff());
    router.push(`/post/${post.id}`);
  };
  const handleShowAll = () => {
    handleAddToHistory(input);
    dispatch(toggleModalOff());
    router.push(`/search?value=${input}`);
  };

  const handleRedirectToPosters = () => {
    dispatch(toggleModalOff());
    router.push(`/posters`);
  };

  return (
    <ModalWrapper styles="py-0" shouldBeWide={true}>
      <div className="w-full h-auto  px-2 py-[6px]">
        <h3 className="w-full text-left font-medium text-xl">
          {t("site-search")}
        </h3>
        <div className="w-full h-10 border my-6 ring-2 transition-colors ring-slate-400/50 rounded flex focus-within:ring-indigo-500">
          <SearchIcon className="h-10 w-10 p-2 shrink-0 text-slate-500/70" />
          <input
            onChange={handleInputChange}
            value={input}
            placeholder={t("start-searching")}
            ref={inputFieldRef}
            className="w-full placeholder:text-sm text-sm h-full outline-none pr-3"
          />
        </div>
        {data && !isFetching && !searchDelay && (
          <>
            <div className="w-full text-left text-sm text-slate-500/80">{`${t(
              "found-search-results"
            )}: ${data.numPosts}`}</div>
            <div className="animate-fadein relative rounded-lg py-6 h-auto w-full my-0 grid grid-cols-1">
              {showPostersLink ? (
                <>
                  <a
                    onClick={handleRedirectToPosters}
                    className="w-full flex items-center justify-center  h-12 mb-4 rounded-lg text-white font-medium hover:text-white bg-indigo-400 hover:bg-indigo-500 transition-all cursor-pointer"
                  >
                    {showPostersLink}
                  </a>
                </>
              ) : (
                <></>
              )}
              {data.data.slice(0, 6).map((item) => (
                <div
                  key={`search-result-${item.id}`}
                  onClick={() => handleSelectPost(item)}
                  className="h-12 mb-2 pr-2 rounded-lg flex justify-between items-center w-full cursor-pointer hover:bg-slate-100 transition-colors animate-fadein"
                >
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md relative">
                    <Image
                      layout="fill"
                      objectFit="cover"
                      blurDataURL={fallbackBase64Img}
                      src={`${process.env.NEXT_PUBLIC_SERVER_BASE}/api/downloadImage?key=${item.image}`}
                      alt={`${item.title} image`}
                    />
                  </div>
                  <div className="text-sm w-full mx-4 text-left font-medium overflow-hidden">
                    {truncateString(item.name, 60)}
                  </div>
                  <div className="sm:flex font-medium text-sm hidden w-fit shrink-0">
                    {`${formatPrice(
                      item.price,
                      item.currency,
                      locale as LocalesEnum
                    )}`}
                  </div>
                </div>
              ))}
            </div>
            <div onClick={handleShowAll} className="max-w-[250px] mx-auto my-6">
              <FancyBtn title={t("show-all-search-results")} />
            </div>
          </>
        )}
        {(isFetching || searchDelay) && (
          <div className="animate-fadein relative rounded-lg p-6 h-32 w-full my-6 flex items-center justify-center">
            <LoaderAbsolute size="md" borderColor="border-slate-200" />
          </div>
        )}
        {error && (
          <div className="animate-fadein bg-slate-50 rounded-lg p-6 h-32 w-full my-6 flex items-center justify-center">
            <span>{t("error")}</span>
          </div>
        )}
        <SearchHistory />
      </div>
    </ModalWrapper>
  );
};

export default SearchModal;

const SearchHistory = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation("modals");
  const { handleClearHistory, searchHistory } = useSearchHistory();
  return (
    <>
      {searchHistory.length > 0 && (
        <>
          <div className="text-sm text-slate-500/80 py-4 mt-2 border-t flex justify-between">
            <span>{t("history")}:</span>
            <button
              onClick={handleClearHistory}
              className=" border-b transition-colors border-transparent hover:border-slate-300"
            >
              {t("clear-history")}
            </button>
          </div>
          {searchHistory.map((item, idx) => (
            <Link
              key={`search-history-item-${idx}`}
              passHref
              href={`/search?value=${item}`}
            >
              <div
                onClick={() => {
                  dispatch(toggleModalOff());
                }}
                className="py-[6px] transition-colors px-2 text-sm w-full text-left hover:bg-slate-100  rounded cursor-pointer"
              >
                {item}
              </div>
            </Link>
          ))}
        </>
      )}
    </>
  );
};

const useSearchHistory = () => {
  const [searchHistory, setSearchHistory] = useState<string[]>(() => {
    const searchHistory = JSON.parse(localStorage.getItem("searchHistory"));
    if (!searchHistory) {
      localStorage.setItem("searchHistory", JSON.stringify([]));
    }
    return searchHistory;
  });
  const handleAddToHistory = (value: string) => {
    const maxHistoryEntries = 5;
    const searchHistory = JSON.parse(localStorage.getItem("searchHistory"));
    if (!searchHistory || !Array.isArray(searchHistory)) {
      localStorage.setItem("searchHistory", JSON.stringify([]));
    }
    if (searchHistory.includes(value)) {
      return;
    }
    if (searchHistory.length > maxHistoryEntries) {
      searchHistory.pop();
    }
    localStorage.setItem(
      "searchHistory",
      JSON.stringify([value, ...searchHistory])
    );
  };
  const handleClearHistory = () => {
    localStorage.setItem("searchHistory", JSON.stringify([]));
    setSearchHistory([]);
  };
  return { searchHistory, handleAddToHistory, handleClearHistory };
};
