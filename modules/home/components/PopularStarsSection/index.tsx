import type { HomeTypes } from '@home/types';
import Link from 'next/link';
import Image from 'next/image';

import { CLIENT_SERVER_BASE } from 'consts/url';
import { IMAGE_BLUR_DATA } from '@common/const';

import ArrowNextIcon from 'public/assets/svg/arrow-next.svg';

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
                <figure className={styles.starsSectionFigure}>
                  <Image
                    className={styles.starsSectionImage}
                    src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${image}`}
                    placeholder="blur"
                    blurDataURL={IMAGE_BLUR_DATA}
                    alt="star picture"
                    fill
                    sizes="250px"
                  />
                </figure>

                <h3 className={styles.starsSectionSubtitle}>
                  {name}
                  <Image
                    src="/assets/svg/arrow-button.svg"
                    alt={name}
                    width={61}
                    height={31}
                  />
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
