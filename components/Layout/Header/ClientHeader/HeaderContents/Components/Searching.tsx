import React, { Dispatch, MutableRefObject, SetStateAction } from "react";
import { SearchIcon } from "@heroicons/react/outline";
import { useDispatch } from "react-redux";
import { useTranslation } from "next-i18next";
import { toggleModalOn } from "../../../../../../store/Modal/modalSlice";

interface Props {
  searchBarRef: MutableRefObject<HTMLInputElement>;
  searchInput: string;
  setSearchInput: Dispatch<SetStateAction<string>>;
}

const Searching = ({ searchBarRef, searchInput, setSearchInput }: Props) => {
  const dispatch = useDispatch();
  const { t } = useTranslation("header");

  return (
    <>
      {/* DESKTOP SEARCH */}
      {
        <div
          onClick={() => {
            dispatch(toggleModalOn("SEARCH"));
          }}
          className="hidden md:flex lg:hidden h-10 w-10 group cursor-pointer rounded-full hover:bg-yellow-50/50 transition-colors items-center justify-center mr-3"
        >
          <SearchIcon className="w-8 h-8 p-[2px] text-glow-yellow" />
        </div>
      }
      <div
        onClick={() => {
          dispatch(toggleModalOn("SEARCH"));
        }}
        className={` relative cursor-pointer h-10 hidden lg:flex items-center justify-start w-full mr-3  rounded-full overflow-hidden bg-slate-100 group hover:bg-slate-200`}
      >
        <SearchIcon className="absolute left-3 shrink-0 opacity-50 w-6 h-6" />
        <input
          className={`pl-10 pr-3 pointer-events-none text-sm bg-slate-100 w-full h-full group-hover:bg-slate-200 transition-colors`}
          placeholder={t("search") + "..."}
          value={searchInput}
          disabled={true}
        />
      </div>
    </>
  );
};

export default Searching;
