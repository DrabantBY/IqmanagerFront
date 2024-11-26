import {
  Dispatch,
  MutableRefObject,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";

import LeftLinks from "./Components/LeftLinks";
import dynamic from "next/dynamic";
import useDebounce from "../../../../../hooks/useDebounce";
import { useSearchPostsQuery } from "../../../../../store/api/iqmApi";

export const HeaderMain = () => {
  const [searchInput, setSearchInput] = useState("");
  // debounce user search input to limit requests
  const debouncedSearchInput = useDebounce<string>(searchInput, 500);
  const { data, isFetching } = useSearchPostsQuery(
    {
      searchEntry: debouncedSearchInput,
      page: 1,
      quantity: 10,
    },
    {
      skip: searchInput.length === 0,
      refetchOnMountOrArgChange: true,
    }
  );

  const searchBarRef = useRef<HTMLInputElement>(null);

  const [searchDelay, setSearchDelay] = useState(false);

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

  return (
    <>
      <div className="flex items-center justify-between w-screen h-full mx-3 md:mx-6 lg:mx-10 sm:max-w-8xl">
        <LeftLinks />
        <DynamicHeaderContents
          searchBarRef={searchBarRef}
          searchInput={searchInput}
          setSearchInput={setSearchInput}
        />
      </div>
    </>
  );
};

const DynamicUserData = dynamic(
  () => import("../HeaderContents/Components/UserData")
);
const DynamicSearching = dynamic(
  () => import("../HeaderContents/Components/Searching")
);
const DynamicRightMenuButtons = dynamic(
  () => import("../HeaderContents/Components/RightMenuButtons")
);

const DynamicHeaderContents = ({
  searchBarRef,
  searchInput,
  setSearchInput,
}: {
  searchBarRef: MutableRefObject<HTMLInputElement>;
  searchInput: string;
  setSearchInput: Dispatch<SetStateAction<string>>;
}) => {
  return (
    <div className="flex justify-end items-center">
      <DynamicUserData />
      <DynamicSearching
        searchBarRef={searchBarRef}
        searchInput={searchInput}
        setSearchInput={setSearchInput}
      />
      <DynamicRightMenuButtons />
    </div>
  );
};
