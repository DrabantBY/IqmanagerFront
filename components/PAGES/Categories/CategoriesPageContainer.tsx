// TRANSLATION DONE
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { useSelector } from 'react-redux';
import { Category } from '../../../store/Categories/categoriesSlice';
import { AppState } from '../../../store/store';
import Button from '../../UI/Buttons/Button';
import ErrorContainer from '../../UI/Errors/ErrorContainer';
import PageHeader from '../../UI/PageHeader';
import Breadcrumb from './Breadcrumb';
import CategoryCard from './CategoryCard';
import st from './Category.module.scss';
import clsx from 'clsx';

interface Props {
  categoriesList: Category[];
}

const CategoriesPageContainer = ({ categoriesList }: Props) => {
  const { t } = useTranslation('categories');
  const data = useSelector((state: AppState) => state.categoriesById);
  const router = useRouter();
  return (
    <div className="animate-fadein">
      <PageHeader
        title={data.categoryName ? data.categoryName : t('categories')}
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
        <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
          <div className="categories__container">
            <div className={clsx(st.categoryGrid, 'w-full')}>
              {categoriesList.map((category) => (
                <CategoryCard
                  key={`category-${category.id}-card`}
                  data={category}
                />
              ))}
            </div>
          </div>
        </section>
      )}
      {categoriesList && categoriesList.length === 0 && (
        <section>
          <div className="categories__container">
            <ErrorContainer
              title={t('nothing-added-yet')}
              button={
                <Button
                  title={t('go-back')}
                  onClick={() => {
                    router.back();
                  }}
                  style="PRIMARY"
                />
              }
            ></ErrorContainer>
          </div>
        </section>
      )}
    </div>
  );
};

export default CategoriesPageContainer;
