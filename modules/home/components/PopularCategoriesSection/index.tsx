import type { HomeTypes } from '@home/types';

import Link from 'next/link';

import { Picture } from '@common/ui';

import NextIcon from 'public/assets/svg/next.svg';
import ArrowNextIcon from 'public/assets/svg/arrow-next.svg';

import styles from './styles.module.scss';

type PopularCategoriesSectionPropsType = {
  categories: HomeTypes.PopularCategory[];
};

export const PopularCategoriesSection = ({
  categories,
}: PopularCategoriesSectionPropsType) => {
  return (
    <section className={styles.popularSection}>
      <div className="__container">
        <h2 className={styles.popularSectionTitle}>
          <Link href="/categories">
            Популярные категории <NextIcon width={18} height={18} />
          </Link>
        </h2>

        <ul className={styles.popularSectionList}>
          {categories
            .slice(0, 4)
            .map(({ id, image, categoryNames, itsEnd, idParent }) => (
              <li key={id}>
                <Link
                  className={styles.popularSectionItemLink}
                  href={
                    itsEnd
                      ? {
                          pathname: '/posts',
                          query: { id, idParent },
                        }
                      : {
                          pathname: `/categories/${idParent}/${id}`,
                        }
                  }
                >
                  <Picture
                    classFigure={styles.popularSectionFigure}
                    classImage={styles.popularSectionImage}
                    src={image}
                    sizes="250px"
                  />

                  <h3 className={styles.popularSectionSubtitle}>
                    {categoryNames}

                    <span>
                      <ArrowNextIcon width={34} height={24} />
                    </span>
                  </h3>
                </Link>
              </li>
            ))}
        </ul>

        <Link className={styles.popularSectionLink} href="/categories">
          смотреть все
        </Link>
      </div>
    </section>
  );
};
