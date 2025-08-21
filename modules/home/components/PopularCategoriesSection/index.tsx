import type { HomeTypes } from '@home/types';

import Link from 'next/link';
import Image from 'next/image';

import { CLIENT_SERVER_BASE } from 'consts/url';
import { IMAGE_BLUR_DATA } from '@common/const';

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
            Популярные категории <ArrowNextIcon />
          </Link>
        </h2>

        <ul className={styles.popularSectionList}>
          {categories.slice(0, 3).map(({ id, image, categoryNames }) => (
            <li key={id}>
              <Link
                className={styles.popularSectionItemLink}
                href={{
                  pathname: '/posts',
                  query: { id },
                  hash: '#breadcrumbs',
                }}
              >
                <figure className={styles.popularSectionFigure}>
                  <Image
                    className={styles.popularSectionImage}
                    src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${image}`}
                    placeholder="blur"
                    blurDataURL={IMAGE_BLUR_DATA}
                    alt="popular category picture"
                    fill
                    sizes="250px"
                  />
                </figure>

                <h3 className={styles.popularSectionSubtitle}>
                  {categoryNames}{' '}
                  <Image
                    src="/assets/svg/arrow-button.svg"
                    alt={categoryNames}
                    width={61}
                    height={31}
                  />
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
