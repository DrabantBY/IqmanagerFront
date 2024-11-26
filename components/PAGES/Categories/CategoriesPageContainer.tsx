// TRANSLATION DONE
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import { Category } from "../../../store/Categories/categoriesSlice";
import { AppState } from "../../../store/store";
import ErrorContainer from "../../UI/Errors/ErrorContainer";
import PageHeader from "../../UI/PageHeader";
import Breadcrumb from "./Breadcrumb";
import CategoryCard from "./CategoryCard";

interface Props {
  categoriesList: Category[];
}

const CategoriesPageContainer = ({ categoriesList }: Props) => {
  const { t } = useTranslation("categories");
  const data = useSelector((state: AppState) => state.categoriesById);
  const router = useRouter();
  return (
    <div className=" w-full h-auto min-h-[800px] max-w-8xl">
      <PageHeader
        title={data.categoryName ? data.categoryName : t("categories")}
        breadcrumb={
          // categoriesList &&
          // categoriesList.length > 0 &&
          // data.breadcrumbData &&
          <Breadcrumb
            data={data.breadcrumbData ? data.breadcrumbData : []}
            currentId={data.currentCategoryId}
            origin="CATEGORIES_PAGE"
          />
        }
      ></PageHeader>

      {categoriesList && categoriesList.length > 0 && (
        <div className="w-full h-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 md:gap-4 md:gap-y-4 lg:gap-y-8 mb-32">
          {categoriesList.map((category) => (
            <CategoryCard
              key={`category-${category.id}-card`}
              data={category}
            />
          ))}
        </div>
      )}
      {categoriesList && categoriesList.length === 0 && (
        <ErrorContainer
          title={t("nothing-added-yet")}
          button={
            <button
              onClick={() => {
                router.back();
              }}
              className="btn-primary"
            >
              {t("go-back")}
            </button>
          }
        ></ErrorContainer>
      )}
    </div>
  );
};

export default CategoriesPageContainer;
