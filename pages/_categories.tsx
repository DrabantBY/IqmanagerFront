// TRANSLATION DONE
import { LoaderMain } from "../components/UI/Loaders/LoaderMain";
import { wrapper } from "../store/store";
import CategoriesPageContainer from "../components/PAGES/Categories/CategoriesPageContainer";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import ErrorContainer from "../components/UI/Errors/ErrorContainer";
import { EmojiSadIcon } from "@heroicons/react/outline";
import { LocalesEnum } from "../components/Modal/LanguageAndLocation/LanguageSelection";
import { useTranslation } from "next-i18next";
import {
  categoriesApi,
  useGetHomeCategoriesQuery,
} from "../store/api/categoriesApi";
import { useRouter } from "next/router";

export const getServerSideProps = wrapper.getServerSideProps(
  (store) =>
    async ({ locale }) => {
      // store.dispatch(fetchCategories(locale as LocalesEnum));
      store.dispatch(
        categoriesApi.endpoints.getHomeCategories.initiate({
          lg: (locale ? locale : "ru") as LocalesEnum,
        })
      );
      await Promise.all(categoriesApi.util.getRunningOperationPromises());

      // console.log(store);

      return {
        props: {
          ...(await serverSideTranslations(locale, [
            "common",
            "header",
            "footer",
            "modals",
            "sidebar",
            "categories",
          ])),
          data: "ok",
          // data: JSON.stringify(store.getState().categories),
        },
      };
    }
);

const Categories = () => {
  const router = useRouter();

  const lg = router.query.lg;
  const result = useGetHomeCategoriesQuery(
    {
      lg: lg as LocalesEnum,
    },
    {
      skip: router.isFallback,
    }
  );

  const { isLoading, error, data } = result;
  // const categories = useSelector((state: AppState) => state.categories);
  const { t } = useTranslation("common");
  if (isLoading) {
    return <LoaderMain />;
  }

  if (error) {
    return (
      <ErrorContainer
        title={t("something-went-wrong")}
        icon={<EmojiSadIcon />}
      />
    );
  }

  if (data) {
    return <CategoriesPageContainer categoriesList={data} />;
  }

  return <LoaderMain />;
};

export default Categories;
