import { useEffect } from "react";
import {
  fetchHeaderData,
  setBasketIds,
  setFavoritesIds,
  updateHeaderBasketAndFavs,
} from "../../../../store/HeaderData/headerSlice";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { AppState } from "../../../../store/store";
import { toggleModalOn } from "../../../../store/Modal/modalSlice";
import { checkLocalStorage } from "../../../../hooks/useCheckLocalStorage";
import { getLSBasketIds } from "../../../../hooks/lsBasket/LSBasket";
import { getLsFavoritesIds } from "../../../../hooks/lsFavorites/LSFavorites";
import PerformerPromptHeader from "./PerformerPromptHeader";
import { HeaderMain } from "./HeaderContents/HeaderMain";

export type LocationType = {
  country: string;
  region: string;
  city: string;
};

const Header = () => {
  checkLocalStorage();
  const router = useRouter();
  const currentURL = router.asPath;
  const dispatch = useDispatch();
  const headerData = useSelector((state: AppState) => state.header);
  const isLoggedIn = headerData.isLoggedIn;
  // Initial load: fetches data. If fails, set header data to the data in localStorage inside fetchHeaderData
  useEffect(() => {
    dispatch(fetchHeaderData());
  }, [dispatch]);

  useEffect(() => {
    if (!isLoggedIn) {
      dispatch(setFavoritesIds(getLsFavoritesIds()));
      dispatch(setBasketIds(getLSBasketIds()));
    }
  }, [dispatch, isLoggedIn]);

  useEffect(() => {
    if (isLoggedIn && !headerData.data.name) {
      dispatch(toggleModalOn("REGISTER_PERSONAL_DATA"));
    }
  }, [dispatch, headerData.data.name, isLoggedIn, currentURL]);

  // refetch basket ids and favs in header if basketToggle changes
  useEffect(() => {
    if (headerData.refetchBasketToggle === 0) {
      return;
    }
    dispatch(updateHeaderBasketAndFavs());
  }, [dispatch, headerData.refetchBasketToggle]);

  return (
    <>
      <PerformerPromptHeader />
      <header
        className={`bg-white  border-b flex justify-center items-center h-16 w-full font-inter`}
      >
        <HeaderMain />
      </header>
    </>
  );
};

export default Header;
