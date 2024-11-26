import Link from "next/link";
import {
  HeartIcon,
  ShoppingBagIcon,
  TranslateIcon,
} from "@heroicons/react/outline";
import { useDispatch, useSelector } from "react-redux";
import { toggleModalOn } from "../../../../../../store/Modal/modalSlice";
import {
  toggleSidebarOff,
  toggleSidebarOn,
} from "../../../../../../store/SidebarStore/sidebarSlice";
import { AppState } from "../../../../../../store/store";

const RightMenuButtons = () => {
  const dispatch = useDispatch();
  const headerData = useSelector((state: AppState) => state.header);
  const sidebar = useSelector((state: AppState) => state.sidebar.isOpen);

  return (
    <>
      <div className="h-auto w-auto hidden sm:block relative">
        <button
          onClick={() => {
            dispatch(toggleModalOn("LANGUAGE_SELECTION"));
          }}
          className="w-auto mr-3 shrink-0 group hover:bg-orange-50/50 hover:shadow-orange-50 shadow-sm shadow-transparent rounded-full flex h-auto items-center transition-all duration-75"
        >
          <TranslateIcon className="h-10 w-10 p-[7px] text-glow-yellow rounded-full" />
        </button>
      </div>

      <Link href="/favorites">
        <a className="flex shrink-0 relative rounded-full hover:bg-orange-50/50 hover:shadow-orange-50 group items-center justify-center cursor-pointer h-10 w-10 mr-4  ">
          <HeartIcon className="h-7 w-7 text-glow-yellow" />

          {headerData && headerData.data && (
            <div
              className={`absolute flex items-center justify-center h-5 w-5 ${
                headerData &&
                headerData.data &&
                headerData.data.favoritesCount > 9
                  ? "w-auto px-1"
                  : ""
              } rounded-full bg-slate-800 text-slate-50 text-xs -right-2 top-7`}
            >
              {headerData && headerData.data && headerData.data.favoritesCount}
            </div>
          )}
        </a>
      </Link>
      <Link href="/basket">
        <a className="hidden shrink-0 sm:flex relative rounded-full group hover:bg-orange-50/50 hover:shadow-orange-50 items-center justify-center cursor-pointer h-10 w-10 mr-4 hover:bg-slate-100 ">
          <ShoppingBagIcon className="h-7 w-7 text-glow-yellow" />
          {headerData && headerData.data && (
            <div
              className={`absolute flex items-center justify-center h-5 w-5 rounded-full ${
                headerData && headerData.data && headerData.data.basketCount > 9
                  ? "w-auto px-1"
                  : ""
              } bg-slate-800 text-slate-50 text-xs -right-2 top-7`}
            >
              {headerData && headerData.data && headerData.data.basketCount}
            </div>
          )}
        </a>
      </Link>

      {/* MENU BTN */}
      {sidebar && <div className="h-12 w-10 shrink-0"></div>}
      <button
        className={` shrink-0 flex flex-col h-10 w-10 justify-center items-center hover:bg-slate-100 rounded-full ${
          sidebar ? "fixed top-3 right-3 z-40" : "z-40"
        }`}
        onClick={() => {
          if (sidebar) {
            dispatch(toggleSidebarOff());
          }
          if (!sidebar) {
            dispatch(toggleSidebarOn());
          }
        }}
      >
        <div
          className={`h-0.5 w-7 my-1 rounded-full bg-black transition ease transform duration-100 ${
            sidebar ? "rotate-45 translate-y-2.5 opacity-100" : "opacity-100"
          }`}
        />
        <div
          className={`h-0.5 w-7 my-1 rounded-full bg-black transition ease transform duration-100 ${
            sidebar ? "opacity-0" : "opacity-100"
          }`}
        />
        <div
          className={`h-0.5 w-7 my-1 rounded-full bg-black transition ease transform duration-100 ${
            sidebar ? "-rotate-45 -translate-y-2.5 opacity-100" : "opacity-100"
          }`}
        />
      </button>
    </>
  );
};

export default RightMenuButtons;
