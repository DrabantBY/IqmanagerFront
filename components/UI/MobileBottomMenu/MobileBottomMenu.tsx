import React from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { AppState } from "../../../store/store";

import {
  SearchIcon,
  ShoppingBagIcon,
  HomeIcon,
  ViewGridIcon,
} from "@heroicons/react/outline";
import { useRouter } from "next/router";
import { toggleModalOff, toggleModalOn } from "../../../store/Modal/modalSlice";

const MobileBottomMenu = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const currentUrl = router.asPath;
  const currentLocale = router.locale;
  const modal = useSelector((state: AppState) => state.modal);
  const searchModalOpen = modal.content === "SEARCH";
  return (
    <div className="z-20 md:hidden bg-slate-50 w-full h-16 bottom-0 fixed flex px-6 items-center justify-center mx-auto">
      <div className="max-w-sm w-full flex justify-between my-1">
        <Link href={`/`}>
          <a className="h-full p-2 w-auto shrink-0 hover:bg-slate-300 rounded-lg  cursor-pointer flex flex-col justify-center items-center  overflow-hidden">
            <HomeIcon
              className={`h-8 w-8 ${
                currentUrl === "/" ? "text-indigo-800" : "text-slate-800"
              }`}
            />
          </a>
        </Link>

        <Link href={`/categories`}>
          <a className="h-full p-2 w-auto shrink-0 hover:bg-slate-300 rounded-lg  cursor-pointer flex flex-col justify-center items-center  overflow-hidden">
            <ViewGridIcon
              className={`h-8 w-8 ${
                currentUrl.startsWith("/categories")
                  ? "text-indigo-800"
                  : "text-slate-800"
              }`}
            />
          </a>
        </Link>

        <div
          onClick={() => {
            if (searchModalOpen) {
              dispatch(toggleModalOff());
            } else {
              dispatch(toggleModalOn("SEARCH"));
            }
          }}
          className="h-full  p-2 w-auto shrink-0 hover:bg-slate-300 rounded-lg cursor-pointer flex flex-col justify-center items-center   overflow-hidden"
        >
          <SearchIcon
            className={`h-8 w-8 ${
              searchModalOpen ? "text-violet-800" : "text-slate-800"
            }`}
          />
        </div>

        <Link href={`/basket`}>
          <a className="h-full  p-2 w-auto shrink-0 hover:bg-slate-300 rounded-lg cursor-pointer flex flex-col justify-center items-center  overflow-hidden">
            <ShoppingBagIcon
              className={`h-8 w-8 ${
                currentUrl === "/basket" ? "text-indigo-800" : "text-slate-800"
              }`}
            />
          </a>
        </Link>
      </div>
    </div>
  );
};

export default MobileBottomMenu;
