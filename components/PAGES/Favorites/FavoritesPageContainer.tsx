import { useSelector } from "react-redux";
import { AppState } from "../../../store/store";
import FavoritesMenu from "./Components/FavoritesMenu";
import FavoriteCardsGrid from "./Components/FavoriteCardsGrid";
import PageHeader from "../../UI/PageHeader";
import { useTranslation } from "next-i18next";
import SearchbarCategoriesContainer from "../../UI/SearchbarCategoriesContainer/SearchbarCategoriesContainer";
import Head from "next/head";

const FavoritesPageContainer = () => {
  const header = useSelector((state: AppState) => state.header);
  const { t } = useTranslation("favorites");
  return (
    <>
      <Head>
        <title>{t("favorites-header")} | IQManager</title>
      </Head>
      <div className=" w-full relative h-auto min-h-screen box-border flex flex-col items-center lg:mx-auto mb-32 max-w-8xl ">
        <PageHeader title={t("favorites-header")}>
          {header.data.favoritesCount > 0 && (
            <span className="md:ml-4 text-sm text-slate-500/80">
              {t("quantity")}: {header.data.favoritesCount}
            </span>
          )}
        </PageHeader>
        {header.data.favoritesCount > 0 && <FavoritesMenu />}
        <FavoriteCardsGrid />
        <div className="h-auto w-full mt-16 md:block py-10 lg:py-14">
          <SearchbarCategoriesContainer />
        </div>
      </div>
    </>
  );
};

export default FavoritesPageContainer;
