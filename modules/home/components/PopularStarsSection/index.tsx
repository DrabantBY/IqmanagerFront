import type { HomeTypes } from '@home/types';

import Link from 'next/link';

import { Picture } from '@common/ui';

import ArrowNextIcon from 'public/assets/svg/arrow-next.svg';
import LongArrowNextIcon from 'public/assets/svg/long-arrow-next.svg';

import styles from './styles.module.scss';

type PopularStarsSectionPropsType = {
  stars: HomeTypes.PopularStar[];
};

export const PopularStarsSection = ({
  stars,
}: PopularStarsSectionPropsType) => {
  return (
    <section className={styles.starsSection}>
      <div className="__container">
        <h2 className={styles.starsSectionTitle}>
          <Link href="/categories">
            Популярные звезды <ArrowNextIcon />
          </Link>
        </h2>

        <ul className={styles.starsSectionList}>
          {stars.slice(0, 4).map(({ id, image, name }) => (
            <li key={id}>
              <Link
                className={styles.starsSectionItemLink}
                href={`/post/${id}`}
              >
                <Picture
                  classFigure={styles.starsSectionFigure}
                  classImage={styles.starsSectionImage}
                  src={image}
                  sizes="250px"
                />

                <h3 className={styles.starsSectionSubtitle}>
                  {name}
                  <span>
                    <LongArrowNextIcon />
                  </span>
                </h3>
              </Link>
            </li>
          ))}
        </ul>

        <Link className={styles.starsSectionLink} href="#">
          смотреть все
        </Link>
      </div>
    </section>
  );
};
